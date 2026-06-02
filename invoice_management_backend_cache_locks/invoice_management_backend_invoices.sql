-- MySQL dump 10.13  Distrib 8.0.36, for Win64 (x86_64)
--
-- Host: localhost    Database: invoice_management_backend
-- ------------------------------------------------------
-- Server version	8.0.36

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `invoices`
--

DROP TABLE IF EXISTS `invoices`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `invoices` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `shop_id` int NOT NULL,
  `vendor_id` int NOT NULL,
  `received_mode` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `reference_no` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `received_date` date NOT NULL,
  `generated_date` date NOT NULL,
  `due_date` date NOT NULL,
  `current_due_amount` double NOT NULL DEFAULT '0',
  `previous_balance` double NOT NULL DEFAULT '0',
  `late_payment_charges` double NOT NULL DEFAULT '0',
  `other_charges` double NOT NULL DEFAULT '0',
  `payment_status` tinyint NOT NULL DEFAULT '0',
  `invoice_attached` tinyint NOT NULL DEFAULT '0',
  `invoice_document` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '0',
  `status` tinyint NOT NULL DEFAULT '0',
  `is_deleted` tinyint NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `invoices`
--

LOCK TABLES `invoices` WRITE;
/*!40000 ALTER TABLE `invoices` DISABLE KEYS */;
INSERT INTO `invoices` VALUES (1,1,37,11,'Email','sdasd','2024-04-11','2024-04-19','2024-04-25',10231,2.35,355,456343,1,1,'1713692029_invoice.pdf',4,0,'2024-04-21 04:03:50','2024-04-25 08:07:34'),(2,1,38,11,'Fax','INC34235423','2024-04-17','2024-04-11','2024-05-01',100,10,0,2,1,1,'1713699737_invoice.pdf',4,0,'2024-04-21 06:12:17','2024-04-23 05:44:17'),(3,1,38,11,'Fax','sdsf','2024-04-16','2024-04-18','2024-05-01',454,45,45,43,1,0,'0',4,0,'2024-04-21 06:39:54','2024-05-03 01:59:01'),(4,1,38,11,'Fax','REF23234234','2024-05-13','2024-05-11','2024-06-13',1222,2,0,0,0,0,'0',4,0,'2024-05-13 00:20:12','2024-05-13 00:20:28'),(5,1,38,11,'Fax','fdvfcggfh','2024-05-14','2024-05-07','2024-05-30',1111,1,3,1,1,1,'1715675497_invoice.pdf',4,0,'2024-05-14 03:01:37','2024-05-14 03:03:15'),(6,1,37,11,'Email','1234567','2024-05-07','2024-05-02','2024-05-30',2000,1000,0,0,1,0,'0',4,0,'2024-05-14 03:18:27','2025-03-29 02:55:06'),(7,1,37,12,'Email','123456789','2024-05-16','2024-05-07','2024-05-30',1500,100,0,0,1,1,'1715677612_invoice.pdf',4,0,'2024-05-14 03:36:52','2024-05-14 03:37:33'),(8,1,38,14,'Email','1236654','2024-05-08','2024-05-03','2024-05-23',5000,200,0,0,1,1,'1715678408_invoice.pdf',4,0,'2024-05-14 03:50:08','2024-05-14 03:54:08'),(9,1,37,11,'Email','ref1234','2025-03-14','2025-03-13','2025-03-21',100,100,0,0,1,0,'0',4,0,'2025-03-29 02:56:48','2025-03-29 03:05:10'),(10,1,37,17,'Email','ref1234','2025-04-26','2025-03-29','2025-04-01',900,0,0,0,1,1,'1743238402_invoice.pdf',4,0,'2025-03-29 03:23:23','2025-03-29 03:27:20'),(11,1,43,18,'Fax','ref1234','2025-03-11','2025-03-11','2025-03-15',900,0,0,0,1,0,'0',5,0,'2025-03-29 03:44:33','2025-03-29 03:51:59'),(12,1,37,12,'Email','ref1234','2025-03-11','2025-03-26','2025-03-28',900,0,0,0,1,0,'0',4,0,'2025-03-29 03:54:28','2025-03-29 03:57:43');
/*!40000 ALTER TABLE `invoices` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-02 13:01:09
