<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Invoice;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use Symfony\Component\Process\Process;

class InvoiceController extends Controller
{
    private function resolvePythonBinary()
    {
        $configured = env('OCR_PYTHON_PATH');
        if (!empty($configured) && file_exists($configured)) {
            return $configured;
        }

        $candidates = [];

        if (strtoupper(substr(PHP_OS, 0, 3)) === 'WIN') {
            $localAppData = env('LOCALAPPDATA');
            $programFiles = env('ProgramFiles');
            $programFilesX86 = env('ProgramFiles(x86)');

            if ($localAppData) {
                $candidates = array_merge(
                    $candidates,
                    glob($localAppData . '\\Programs\\Python\\Python*\\python.exe') ?: []
                );
            }

            if ($programFiles) {
                $candidates = array_merge(
                    $candidates,
                    glob($programFiles . '\\Python*\\python.exe') ?: []
                );
            }

            if ($programFilesX86) {
                $candidates = array_merge(
                    $candidates,
                    glob($programFilesX86 . '\\Python*\\python.exe') ?: []
                );
            }
        }

        return count($candidates) > 0 ? $candidates[0] : null;
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        try {
            $query = Invoice::with(['user:id,name', 'shop:id,name', 'vendor:id,name,type'])->latest();
    
            // Dynamically add filters based on request parameters
            $filters = $request->only(['payment_status', 'status', 'another_filter']);
    
            foreach ($filters as $key => $value) {
                // Check if the filter parameter is valid
                if ($value !== null) {
                    // Apply filter to the query
                    $query->where($key, $value);
                }
            }
    
            $invoices = $query->paginate(10);
    
            return response()->json(['status_code' => 200, 'data' => $invoices, 'status' => true, 'message' => 'Success']);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 404);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            // Check if the user has admin role or invoice role
            if ($request->user()->role != 'admin' && $request->user()->role != 'invoice') {
                return response()->json(['message' => 'You are not authorized to create invoices'], 401);
            }

            // Validate the incoming request data
            $validatedData = $request->validate([
                'shop_id' => 'required|integer',
                'vendor_id' => 'required|integer',
                'received_mode' => 'required|string|max:255',
                'reference_no' => 'required|string|max:255',
                'received_date' => 'required|date',
                'generated_date' => 'required|date',
                'due_date' => 'required|date',
                'current_due_amount' => 'required|numeric',
                'previous_balance' => 'required|numeric',
                'late_payment_charges' => 'required|numeric',
                'other_charges' => 'required|numeric',
                'payment_status' => 'required|boolean',
                'invoice_attached' => 'required|boolean',
                'invoice_document' => 'nullable|file|max:10240', // Assuming maximum file size of 10MB
            ]);


            $validatedData['user_id'] = $request->user()->id;

            if ($request->hasFile('invoice_document')) {
                $file = $request->file('invoice_document');
                $fileName = time() . '_invoice.' . $file->getClientOriginalExtension();
                // Store the file in the storage/app/invoices directory
                $file->storeAs('invoice', $fileName);
                // Set the file name in the validated data
                $validatedData['invoice_document'] = $fileName;
            }

            // Create a new invoice record
            $invoice = Invoice::create($validatedData);

            return response()->json(['status_code' => 200, 'data' => $invoice, 'status' => true, 'message' => 'Invoice created successfully']);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 400);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        try {
            // Retrieve the invoice with the given ID along with its associated shop details
            $invoice = Invoice::with(['user:id,name', 'shop:id,name', 'vendor:id,name,type'])->findOrFail($id);

            return response()->json(['status_code' => 200, 'data' => $invoice, 'status' => true, 'message' => 'Success']);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 404);
        }
    }

    public function invoiceDownload($filename)
    {
        $path = storage_path('..\\storage\\app\\invoice\\' . $filename);
        return response()->download($path);
    }

    public function extract(Request $request)
    {
        try {
            if ($request->user()->role != 'admin' && $request->user()->role != 'invoice') {
                return response()->json(['message' => 'You are not authorized to extract invoice data'], 401);
            }

            $validatedData = $request->validate([
                'document' => 'required|file|mimes:jpg,jpeg,png,webp,pdf|max:10240',
            ]);

            $scriptPath = base_path('scripts/ocr_extract.py');
            if (!file_exists($scriptPath)) {
                return response()->json(['message' => 'OCR script file was not found.'], 500);
            }

            $pythonBinary = $this->resolvePythonBinary();
            $uploadedFile = $validatedData['document'];

            if (!$pythonBinary) {
                return response()->json([
                    'message' => 'OCR extraction is not configured.',
                    'error' => 'Python was not found. Install Python and set OCR_PYTHON_PATH in the backend .env file to the full python.exe path.',
                ], 422);
            }

            $process = new Process([
                $pythonBinary,
                $scriptPath,
                $uploadedFile->getRealPath(),
            ]);

            $process->setTimeout(120);
            $process->run();

            if (!$process->isSuccessful()) {
                return response()->json([
                    'message' => 'OCR extraction failed.',
                    'error' => trim($process->getErrorOutput()) ?: trim($process->getOutput()),
                ], 422);
            }

            $decoded = json_decode($process->getOutput(), true);

            if (!is_array($decoded)) {
                return response()->json([
                    'message' => 'OCR extraction returned an invalid response.',
                ], 422);
            }

            if (isset($decoded['error'])) {
                return response()->json([
                    'message' => 'OCR extraction failed.',
                    'error' => $decoded['error'],
                ], 422);
            }

            return response()->json([
                'status_code' => 200,
                'status' => true,
                'message' => 'Invoice data extracted successfully.',
                'data' => $decoded,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error occurred while extracting invoice data.',
                'errors' => $e->getMessage(),
            ], 400);
        }
    }

    public function downloadByID($id)
    {
        try {
            $file_name = 'invoice.xlsx';

            // Define headings (column names)
            $headings = [
                'Invoice Reference Number',
                'Invoice Clerk',
                'Shop Name',
                'Vendor Name',
                'Vendor Type',
                'Received Mode',
                'Received Date',
                'Due Date',
                'Current Due Amount',
                'Previous Balance',
                'Late Payment Charges',
                'Other Charges',
                'Payment Status',
                'Status',
                // Add more headings as needed
            ];

            // Download Excel file with headings and data
            return Invoice::select(
                'invoices.reference_no as reference_no',
                'users.name as user_name',
                'shops.name as shop_name',
                'vendors.name as vendor_name',
                'vendors.type as vendor_type',
                'invoices.received_mode as received_mode',
                'invoices.received_date as received_date',
                'invoices.due_date as due_date',
                'invoices.current_due_amount as current_due_amount',
                'invoices.previous_balance as previous_balance',
                'invoices.late_payment_charges as late_payment_charges',
                'invoices.other_charges as other_charges',
                DB::raw('(CASE WHEN invoices.payment_status = 0 THEN "Unpaid" WHEN invoices.payment_status = 1 THEN "Paid" END) as payment_status'),
                DB::raw('(CASE WHEN invoices.status = 0 THEN "Added" WHEN invoices.status = 1 THEN "Upaid" WHEN invoices.status = 2 THEN "Paid" WHEN invoices.status = 3 THEN "Flaged" END) as status'),
            )
                ->join('users', 'invoices.user_id', '=', 'users.id')
                ->join('shops', 'invoices.shop_id', '=', 'shops.id')
                ->join('vendors', 'invoices.vendor_id', '=', 'vendors.id')
                ->where('invoices.id', $id)
                ->get()
                ->prepend($headings) // Prepend headings to the collection
                ->downloadExcel($file_name);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 404);
        }
    }

    public function download()
    {
        try {

            $file_name = 'invoice' . '.xlsx';

            // Define headings (column names)
            $headings = [
                'Invoice Reference Number',
                'Invoice Clerk',
                'Shop Name',
                'Vendor Name',
                'Vendor Type',
                'Received Mode',
                'Received Date',
                'Invoice Generated Date',
                'Due Date',
                'Current Due Amount',
                'Previous Balance',
                'Late Payment Charges',
                'Other Charges',
                'Payment Status',
                'Status',
                // Add more headings as needed
            ];

            // Download Excel file with headings and data
            return Invoice::select(
                'invoices.reference_no as reference_no',
                'users.name as user_name',
                'shops.name as shop_name',
                'vendors.name as vendor_name',
                'vendors.type as vendor_type',
                'invoices.received_mode as received_mode',
                'invoices.received_date as received_date',
                'invoices.generated_date as generated_date',
                'invoices.due_date as due_date',
                'invoices.current_due_amount as current_due_amount',
                'invoices.previous_balance as previous_balance',
                'invoices.late_payment_charges as late_payment_charges',
                'invoices.other_charges as other_charges',
                DB::raw('(CASE WHEN invoices.payment_status = 0 THEN "Unpaid" WHEN invoices.payment_status = 1 THEN "Paid" END) as payment_status'),
                DB::raw('(CASE WHEN invoices.status = 0 THEN "Added" WHEN invoices.status = 1 THEN "Upaid" WHEN invoices.status = 2 THEN "Paid" WHEN invoices.status = 3 THEN "Flaged" END) as status'),
            )
                ->join('users', 'invoices.user_id', '=', 'users.id')
                ->join('shops', 'invoices.shop_id', '=', 'shops.id')
                ->join('vendors', 'invoices.vendor_id', '=', 'vendors.id')
                ->get()
                ->prepend($headings) // Prepend headings to the collection
                ->downloadExcel($file_name);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 401);
        }
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        try {
            // Find the invoice by ID
            $invoice = Invoice::findOrFail($id);

            if ($request->user()->role != 'admin' && $request->user()->role != 'invoice') {
                return response()->json(['message' => 'You are not authorized to create invoices'], 401);
            }

            // Validate the incoming request data
            $validatedData = $request->validate([
                'shop_id' => 'required|integer',
                'vendor_id' => 'required|integer',
                'received_mode' => 'required|string|max:255',
                'reference_no' => 'required|string|max:255',
                'received_date' => 'required|date',
                'generated_date' => 'required|date',
                'due_date' => 'required|date',
                'current_due_amount' => 'required|numeric',
                'previous_balance' => 'required|numeric',
                'late_payment_charges' => 'required|numeric',
                'other_charges' => 'required|numeric',
                'payment_status' => 'required|boolean',
                'invoice_attached' => 'required|boolean',
                'invoice_document' => 'nullable|file|max:10240', // Assuming maximum file size of 10MB
            ]);


            $validatedData['user_id'] = $request->user()->id;

            // Handle file upload
            if ($request->hasFile('invoice_document')) {
                $file = $request->file('invoice_document');
                $fileName = time() . '_' . $file->getClientOriginalName();
                // Store the file in the storage/app/public directory
                $file->storeAs('invoice', $fileName);
                // Delete previous invoice document if exists
                if ($invoice->invoice_document) {
                    Storage::delete('invoice/' . $invoice->invoice_document);
                }
                // Set the new file name in the validated data
                $validatedData['invoice_document'] = $fileName;
            }

            // Update the invoice record
            $invoice->update($validatedData);

            return response()->json(['status_code' => 200, 'data' => $invoice, 'status' => true, 'message' => 'Invoice updated successfully']);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 400);
        }
    }

    public function updateStatus(Request $request, $id)
    {
        try {
            // Find the invoice by ID
            $invoice = Invoice::findOrFail($id);

            // Validate the incoming request data
            $validatedData = $request->validate([
                'status' => 'required|integer', // Validation rule for status
            ]);

            // Update only the status column
            $invoice->update(['status' => $validatedData['status']]);

            return response()->json(['status_code' => 200, 'data' => $invoice, 'status' => true, 'message' => 'is_flag column updated successfully']);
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
            // Find the invoice by ID
            $invoice = Invoice::findOrFail($id);

            // Delete the invoice document if it exists
            if ($invoice->invoice_document) {
                Storage::delete('invoice/' . $invoice->invoice_document);
            }

            // Delete the invoice record
            $invoice->delete();

            return response()->json(['status_code' => 200, 'status' => true, 'message' => 'Invoice deleted successfully']);
        } catch (\Exception $e) {
            return response()->json(['errors' => $e->getMessage()], 400);
        }
    }
}
