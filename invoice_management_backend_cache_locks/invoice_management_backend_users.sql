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
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('admin','invoice','payment','supervisor') COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_active` tinyint NOT NULL DEFAULT '1',
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'admin','admin@test.com','$2y$12$R7l7Ol/yKMo4owg5TzVMkOZTuM13MpseRqYOrFp.O7F0N3zS32db6','admin',1,NULL,'2024-04-01 05:12:42','2024-05-14 03:47:57'),(2,'Tushar','tushar@test.com','$2y$12$vyXOjLuNPC3BVGLqVK.XS.oFtneiU7BZWhOvxXqt.6tY6XXQH/DeG','payment',1,NULL,'2024-04-01 05:23:22','2025-03-29 02:52:36'),(4,'Prince','prince@test.com','$2y$12$riNwuNW5x3PJhz.MmBvHh.GZnbWx8Qi.DfubFydL2FqJVgHKE8Lom','supervisor',1,NULL,'2024-04-12 04:14:47','2024-04-15 00:39:06'),(5,'Meet','meet@test.com','$2y$12$8PWxvLKTg41Adq8CBtZ3GeExdxhYMDMpQHmSXvUmnlVKop93UgJbi','payment',1,NULL,'2024-04-12 11:34:18','2024-09-15 01:38:55'),(6,'Neel','neel@test.com','$2y$12$peYZtuZum.9Ev1QIgZmt3ONuFWRswy1EKbqnOI.nRTu1mqm2n.SIm','invoice',1,NULL,'2024-04-12 15:09:27','2024-04-15 00:39:07'),(7,'Pratik','pratik@test.com','$2y$12$vzjk0MU0Jk9904ijkpjG1uYi8FfE2BUDniMrXIjxiUuxm29lRqyfe','supervisor',1,NULL,'2024-04-12 15:15:39','2024-04-15 00:39:08'),(8,'Pratik','pratik1@test.com','$2y$12$uCTyn6.6Lu42.GNDhQ5rj.uXd9Dg5Wj73f.LD5BJb/O/Ag/TWJMh2','supervisor',1,NULL,'2024-04-12 15:16:15','2024-04-15 00:39:08'),(9,'dsvxcv','da@test.com','$2y$12$T6oBJRNgmlywhbia9udzQuRMvtDO0PK2Fe1EVDEG9CGTvZxLSlJfG','invoice',1,NULL,'2024-04-12 15:17:38','2025-03-29 02:27:20'),(10,'Invocie','admin3@test.com','$2y$12$ID9is5Sy6annIU4ThDm/AezFtCWFwyUlwYAlpSifNAbRxF0zzPAKa','invoice',1,NULL,'2024-04-12 15:19:49','2024-04-15 00:39:22'),(11,'Parth','parth@test.com','$2y$12$mMviNNVmJp9zBY5pVTlvUOtM/qm/SdjDqhFHofzaU.XA1QOHDhDPS','invoice',1,NULL,'2024-04-12 15:22:44','2025-03-29 04:05:27'),(12,'xcvxv','admxcvin@test.com','$2y$12$ETKYJShMfMA.bdsuPwxWyO7BAW6gj2BAb.4jyUx4ohI4GvzsawF4S','payment',1,NULL,'2024-04-12 15:23:37','2024-04-12 15:23:37'),(13,'dfds','addsfsdmin@test.com','$2y$12$EUAdDiPVhwcHCWLUjXqStO/iQRd/W1QTfqaRmrX6IkzV2QX8BZVLS','invoice',1,NULL,'2024-04-12 15:25:27','2024-04-12 15:25:27'),(14,'last','lasy@test.com','$2y$12$.Fx7S7B5ORzXmVcgl8nWguq9k.TCmWC.rE6f0PNVLGvCTEughPVzG','invoice',0,NULL,'2024-04-12 15:30:38','2024-04-12 23:43:04'),(15,'rgdfg','fgdfg@test.com','$2y$12$OfTps2kND7USFKd.1wLdkObGJGVPSb2U2iZF8RsSqaqqi186jbQ9G','payment',1,NULL,'2024-04-12 22:01:30','2024-04-12 22:01:30'),(16,'dxfxdfxdf','dfxdf@test.com','$2y$12$NpSdVZ3ykYlAFmYlzwBW7.Gw1FHQdY5kGddAJqvZCW.0KcrqF7sn2','payment',1,NULL,'2024-04-12 23:47:15','2024-04-12 23:47:15'),(17,'sdsd','adsdsdmin@test.com','$2y$12$xkXAfQQN02SPf7/zb14DWuXtGUxjKNLZnR/GqK4h6L45hvFu0WRNi','invoice',1,NULL,'2024-04-14 04:16:47','2024-04-14 04:16:47'),(18,'Test','test@test.com','$2y$12$ItF9t..USvRui16JcjvDnuJ5mLxB/fReUitcgVrVbh7pnqxxEG.O6','invoice',1,NULL,'2024-05-16 00:21:50','2024-05-16 00:21:50'),(19,'Ketan','ketan@test.com','$2y$12$eqGdr39Ncqhsx8GFiShMG.RZ98EZGvl2oUyVx7KS4tKCuVzT.vs.O','payment',1,NULL,'2025-03-29 03:24:32','2025-03-29 03:25:25');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-02 13:01:11
