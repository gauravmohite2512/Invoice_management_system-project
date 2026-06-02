<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Invoice;
use App\Models\Payment;
use Illuminate\Database\QueryException;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;

class PaymentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            // Retrieve all payments with their associated Payment
            $payments = Payment::with(['invoice.shop', 'invoice.vendor', 'invoice.user', 'user'])->paginate(10);

            return response()->json(['status_code' => 200, 'data' => $payments, 'status' => true, 'message' => 'Payments retrieved successfully with associated invoices']);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 400);
        }
    }

    public function getPaymentDetails($shopId, $vendorId)
    {
        try {
            $paymentDetails = Payment::selectRaw('MAX(payment_date) AS last_payment_date, MAX(payment_amount) AS last_payment_amount, AVG(payment_amount) AS average_payment_amount')
                ->join('invoices', 'payments.invoice_id', '=', 'invoices.id')
                ->where('invoices.shop_id', $shopId)
                ->where('invoices.vendor_id', $vendorId)
                ->first();

            if ($paymentDetails) {
                return response()->json($paymentDetails);
            } else {
                return response()->json(['message' => 'Payment details not found.'], 404);
            }
        } catch (QueryException $e) {
            // Log the error or handle it as needed
            return response()->json(['message' => 'An error occurred while fetching payment details.'], 500);
        }
    }
    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            // Validate the incoming request data
            $validatedData = $request->validate([
                'invoice_id' => 'required|integer',
                'payment_amount' => 'required|numeric',
                'payment_mode' => 'required|string|max:255',
                'reference_no' => 'required|string|max:255',
                'payment_date' => 'required|date',
                'balance_amount' => 'nullable|numeric',
                'total_outstanding_paid' => 'nullable|numeric',
                'payment_status' => 'required|boolean',
                'payment_reciept_attached' => 'required|boolean',
                'invoice_document' => 'nullable|file|max:10240',
            ]);

            $invoice = Payment::where('invoice_id', $validatedData['invoice_id'])->get();
            if ($invoice->count() > 0) {
                return response()->json(['message' => 'Payment of this invoice already added'], 422);
            }
            $validatedData['user_id'] = $request->user()->id;

            if ($request->hasFile('payment_reciept')) {
                $file = $request->file('payment_reciept');
                $fileName = time() . '_' . $file->getClientOriginalName();
                // Store the file in the storage/app/payment directory
                $file->storeAs('payment', $fileName);
                // Set the file name in the validated data
                $validatedData['payment_reciept'] = $fileName;
            }

            // Create a new payment record
            $payment = Payment::create($validatedData);

            // Update invoice payment status if required
            if ($validatedData['payment_status'] == "1") {
                // Find the associated invoice
                $invoice = Invoice::find($payment->invoice_id);
                // Update payment status to 1 (paid)
                $invoice->update(['payment_status' => 1]);
            }

            // Optionally, return a response indicating success
            return response()->json(['message' => 'Payment created successfully', 'payment' => $payment], 201);
        } catch (ValidationException $e) {
            // Validation failed
            return response()->json(['message' => 'Validation failed', 'errors' => $e->errors()], 422);
        } catch (\Exception $e) {
            // Other exceptions
            return response()->json(['message' => 'Error occurred while processing the request'], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        try {
            // Retrieve all payments with their associated invoices
            $payments = Payment::with(['invoice.shop', 'invoice.vendor', 'invoice.user', 'user'])->findOrFail($id);

            return response()->json(['status_code' => 200, 'data' => $payments, 'status' => true, 'message' => 'Payment retrieved successfully with associated invoice']);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 400);
        }
    }

    public function getFlaggedPayments()
    {
        try {
            $flaggedPayment = Payment::with(['invoice.shop', 'invoice.vendor', 'invoice.user', 'user'])
                ->where('is_flag', true)
                ->paginate(10);

            return response()->json(['status_code' => 200, 'data' => $flaggedPayment, 'status' => true, 'message' => 'Flagged Payment retrieved successfully']);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 400);
        }
    }

    public function downloadByID($id)
    {
        try {
            $fileName = 'payment.xlsx';

            $headings = [
                'Payment Reference Number',
                'Payment Clerk',
                'Invoice Clerk',
                'Shop Name',
                'Vendor Name',
                'Vendor Type',
                'Payment Mode',
                'Payment Date',
                'Payment Amount',
                'Balance Amount',
                'Total Outstanding Paid',
                'Payment Status',
                'Flagged',
            ];

            return Payment::select(
                'payments.reference_no as reference_no',
                'payment_user.name as payment_clerk',
                'invoice_user.name as invoice_clerk',
                'shops.name as shop_name',
                'vendors.name as vendor_name',
                'vendors.type as vendor_type',
                'payments.payment_mode as payment_mode',
                'payments.payment_date as payment_date',
                'payments.payment_amount as payment_amount',
                'payments.balance_amount as balance_amount',
                DB::raw('(CASE WHEN payments.total_outstanding_paid = 0 THEN "No" WHEN payments.total_outstanding_paid = 1 THEN "Yes" END) as total_outstanding_paid'),
                DB::raw('(CASE WHEN payments.payment_status = 0 THEN "Unpaid" WHEN payments.payment_status = 1 THEN "Paid" END) as payment_status'),
                DB::raw('(CASE WHEN payments.is_flag = 0 THEN "No" WHEN payments.is_flag = 1 THEN "Yes" END) as flagged')
            )
                ->join('invoices', 'payments.invoice_id', '=', 'invoices.id')
                ->join('users as payment_user', 'payments.user_id', '=', 'payment_user.id')
                ->join('users as invoice_user', 'invoices.user_id', '=', 'invoice_user.id')
                ->join('shops', 'invoices.shop_id', '=', 'shops.id')
                ->join('vendors', 'invoices.vendor_id', '=', 'vendors.id')
                ->where('payments.id', $id)
                ->get()
                ->prepend($headings)
                ->downloadExcel($fileName);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 404);
        }
    }

    public function download()
    {
        try {
            $fileName = 'payments.xlsx';

            $headings = [
                'Payment Reference Number',
                'Payment Clerk',
                'Invoice Clerk',
                'Shop Name',
                'Vendor Name',
                'Vendor Type',
                'Payment Mode',
                'Payment Date',
                'Payment Amount',
                'Balance Amount',
                'Total Outstanding Paid',
                'Payment Status',
                'Flagged',
            ];

            return Payment::select(
                'payments.reference_no as reference_no',
                'payment_user.name as payment_clerk',
                'invoice_user.name as invoice_clerk',
                'shops.name as shop_name',
                'vendors.name as vendor_name',
                'vendors.type as vendor_type',
                'payments.payment_mode as payment_mode',
                'payments.payment_date as payment_date',
                'payments.payment_amount as payment_amount',
                'payments.balance_amount as balance_amount',
                DB::raw('(CASE WHEN payments.total_outstanding_paid = 0 THEN "No" WHEN payments.total_outstanding_paid = 1 THEN "Yes" END) as total_outstanding_paid'),
                DB::raw('(CASE WHEN payments.payment_status = 0 THEN "Unpaid" WHEN payments.payment_status = 1 THEN "Paid" END) as payment_status'),
                DB::raw('(CASE WHEN payments.is_flag = 0 THEN "No" WHEN payments.is_flag = 1 THEN "Yes" END) as flagged')
            )
                ->join('invoices', 'payments.invoice_id', '=', 'invoices.id')
                ->join('users as payment_user', 'payments.user_id', '=', 'payment_user.id')
                ->join('users as invoice_user', 'invoices.user_id', '=', 'invoice_user.id')
                ->join('shops', 'invoices.shop_id', '=', 'shops.id')
                ->join('vendors', 'invoices.vendor_id', '=', 'vendors.id')
                ->get()
                ->prepend($headings)
                ->downloadExcel($fileName);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 404);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        try {
            // Validate incoming request data
            $validatedData = $request->validate([
                'payment_amount' => 'numeric',
                'payment_mode' => 'string|max:255',
                'reference_no' => 'string|max:255',
                'payment_date' => 'date',
                'balance_amount' => 'numeric',
                'total_outstanding_paid' => 'numeric',
                'payment_status' => 'boolean',
                'payment_receipt_attached' => 'boolean',
                'payment_receipt' => 'nullable|string|max:255',
            ]);

            // Find the payment record by ID
            $payment = Payment::find($id);

            if (!$payment) {
                return response()->json(['message' => 'Payment not found'], 404);
            }

            if ($request->hasFile('payment_receipt')) {
                $file = $request->file('payment_receipt');
                $fileName = time() . '_' . $file->getClientOriginalName();
                // Store the file in the storage/app/public directory
                $file->storeAs('payment', $fileName);
                // Delete previous invoice document if exists
                if ($payment->payment_receipt) {
                    Storage::delete('payment/' . $payment->payment_receipt);
                }
                // Set the new file name in the validated data
                $validatedData['payment_receipt'] = $fileName;
            }

            // Update the payment record with validated data
            $payment->update($validatedData);

            return response()->json(['status_code' => 200, 'status' => true, 'message' => 'Payment updated successfully', 'data' => $payment], 200);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 400);
        }
    }

    public function updateIsFlag(Request $request, $id)
    {
        try {
            // Find the payment by ID
            $payment = Payment::findOrFail($id);

            // Validate the incoming request data
            $validatedData = $request->validate([
                'is_flag' => 'required|boolean', // Validation rule for is_flag
            ]);

            // Update only the is_flag column
            $payment->update(['is_flag' => $validatedData['is_flag']]);

            return response()->json(['status_code' => 200, 'data' => $payment, 'status' => true, 'message' => 'is_flag column updated successfully']);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 400);
        }
    }
    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        try {
            // Find the payment by ID
            $payment = Payment::findOrFail($id);

            // Delete the payment document if it exists
            if ($payment->payment_reciept) {
                Storage::delete('payment/' . $payment->payment_reciept);
            }

            // Delete the payment record
            $payment->delete();

            return response()->json(['status_code' => 200, 'status' => true, 'message' => 'payment deleted successfully']);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 400);
        }
    }
}
