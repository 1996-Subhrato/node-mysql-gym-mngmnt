-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 20, 2025 at 09:32 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `gym_website`
--

-- --------------------------------------------------------

--
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `age` int(11) NOT NULL,
  `gender` varchar(255) NOT NULL,
  `status` varchar(255) DEFAULT 'Active',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`id`, `name`, `email`, `password`, `age`, `gender`, `status`, `createdAt`, `updatedAt`) VALUES
(1, 'Sourav Mourya', 'souravmourya203@gmail.com', '123', 22, 'male', 'Active', '2025-01-30 09:51:05', '2025-02-01 06:17:10'),
(2, 'rishabh', 'rc12123@gmail.com', '123', 25, 'male', 'Active', '2025-01-30 09:57:37', '2025-01-30 09:57:37'),
(3, 'rishabh', 'rc12123@gmail.com', '123', 25, 'male', 'Active', '2025-01-30 09:57:40', '2025-01-30 09:57:40'),
(4, 'ridhima', 'ridhima@gmail.com', '123', 25, 'female', 'Active', '2025-01-30 10:03:24', '2025-01-30 10:03:24');

-- --------------------------------------------------------

--
-- Table structure for table `assign_workouts`
--

CREATE TABLE `assign_workouts` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `workoutPlanId` int(11) NOT NULL,
  `start_date` varchar(255) NOT NULL,
  `end_date` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `assign_workouts`
--

INSERT INTO `assign_workouts` (`id`, `userId`, `workoutPlanId`, `start_date`, `end_date`, `createdAt`, `updatedAt`) VALUES
(5, 7, 7, '2/19/2025', 'Wed Mar 05 2025', '2025-02-19 07:22:59', '2025-02-19 07:22:59'),
(7, 8, 7, '2/20/2025', 'Thu Mar 06 2025', '2025-02-20 08:23:43', '2025-02-20 08:23:43'),
(8, 8, 5, '2/20/2025', 'Thu Feb 27 2025', '2025-02-20 08:23:53', '2025-02-20 08:23:53');

-- --------------------------------------------------------

--
-- Table structure for table `packages`
--

CREATE TABLE `packages` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `duration` int(11) NOT NULL,
  `fees` int(11) NOT NULL,
  `photo` varchar(255) NOT NULL,
  `detail` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `packages`
--

INSERT INTO `packages` (`id`, `name`, `duration`, `fees`, `photo`, `detail`, `createdAt`, `updatedAt`) VALUES
(5, 'Bronze', 1, 5000, '/packagePic/1month.jpeg', 'Gym Access (Limited Hours)\r\n✅ Cardio Machines (Treadmills, Cycles)\r\n✅ Free Weights & Strength Equipment\r\n✅ Locker Room Access\r\n✅ Drinking Water', '2025-02-19 12:11:16', '2025-02-19 12:11:16');

-- --------------------------------------------------------

--
-- Table structure for table `trainers`
--

CREATE TABLE `trainers` (
  `id` int(11) NOT NULL,
  `full_name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(255) NOT NULL,
  `experience` int(11) NOT NULL,
  `specialization` varchar(255) NOT NULL,
  `profile_picture` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `trainers`
--

INSERT INTO `trainers` (`id`, `full_name`, `email`, `phone`, `experience`, `specialization`, `profile_picture`, `createdAt`, `updatedAt`) VALUES
(3, 'Raghav Arora', 'raghav@gmail.com', '9056783439', 2, 'weight lifting', '/trainerPic/trainer1.jpeg', '2025-02-01 10:22:10', '2025-02-01 10:22:10');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `first_name` varchar(255) NOT NULL,
  `last_name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `mobile` varchar(255) NOT NULL,
  `gender` varchar(255) NOT NULL,
  `photo` varchar(255) NOT NULL,
  `address` varchar(255) NOT NULL,
  `city` varchar(255) NOT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'Active',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `first_name`, `last_name`, `email`, `password`, `mobile`, `gender`, `photo`, `address`, `city`, `status`, `createdAt`, `updatedAt`) VALUES
(7, 'Sourav', 'Mourya', 'souravmourya203@gmail.com', '1234', '7009057835', 'male', '/usersPic/profilePic.jpg', 'L-7/2842 muraby wali gali', 'Amritsar', 'Active', '2025-02-19 06:06:17', '2025-02-19 06:26:40'),
(8, 'gourav', 'Mourya', 'souravmourya2003@gmail.com', '123', '7009057835', 'male', '/usersPic/profilePic.jpg', 'L-7/2842 muraby wali gali', 'Amritsar', 'Active', '2025-02-20 08:17:58', '2025-02-20 08:17:58');

-- --------------------------------------------------------

--
-- Table structure for table `user_memberships`
--

CREATE TABLE `user_memberships` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `packageId` int(11) NOT NULL,
  `start_date` varchar(255) NOT NULL,
  `end_date` varchar(255) NOT NULL,
  `status` varchar(255) DEFAULT 'Active',
  `amount` int(11) DEFAULT NULL,
  `payment_method` varchar(255) NOT NULL DEFAULT 'Online',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user_memberships`
--

INSERT INTO `user_memberships` (`id`, `userId`, `packageId`, `start_date`, `end_date`, `status`, `amount`, `payment_method`, `createdAt`, `updatedAt`) VALUES
(1006, 7, 5, '2/19/2025', 'Fri Mar 21 2025', 'Deactive', 5000, 'Online', '2025-02-19 12:44:44', '2025-02-19 12:57:20'),
(1007, 7, 5, '2/19/2025', 'Fri Mar 21 2025', 'Active', 5000, 'Online', '2025-02-19 12:57:40', '2025-02-19 12:57:40'),
(1008, 8, 5, '2/20/2025', 'Sat Mar 22 2025', 'Active', 5000, 'Online', '2025-02-20 08:22:59', '2025-02-20 08:22:59');

-- --------------------------------------------------------

--
-- Table structure for table `workout_plans`
--

CREATE TABLE `workout_plans` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` varchar(255) NOT NULL,
  `duration` int(11) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `workout_plans`
--

INSERT INTO `workout_plans` (`id`, `name`, `description`, `duration`, `createdAt`, `updatedAt`) VALUES
(5, 'Strength Foundation', 'Focus on building basic strength with compound lifts', 1, '2025-02-07 06:19:16', '2025-02-07 06:19:16'),
(7, 'Hypertrophy (Muscle Gain)', 'Increase volume and intensity for muscle growth', 2, '2025-02-07 06:19:54', '2025-02-07 06:21:46');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `assign_workouts`
--
ALTER TABLE `assign_workouts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `userId` (`userId`),
  ADD KEY `workoutPlanId` (`workoutPlanId`);

--
-- Indexes for table `packages`
--
ALTER TABLE `packages`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `trainers`
--
ALTER TABLE `trainers`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `user_memberships`
--
ALTER TABLE `user_memberships`
  ADD PRIMARY KEY (`id`),
  ADD KEY `userId` (`userId`),
  ADD KEY `packageId` (`packageId`);

--
-- Indexes for table `workout_plans`
--
ALTER TABLE `workout_plans`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `assign_workouts`
--
ALTER TABLE `assign_workouts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `packages`
--
ALTER TABLE `packages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `trainers`
--
ALTER TABLE `trainers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `user_memberships`
--
ALTER TABLE `user_memberships`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1009;

--
-- AUTO_INCREMENT for table `workout_plans`
--
ALTER TABLE `workout_plans`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `assign_workouts`
--
ALTER TABLE `assign_workouts`
  ADD CONSTRAINT `assign_workouts_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `assign_workouts_ibfk_2` FOREIGN KEY (`workoutPlanId`) REFERENCES `workout_plans` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `user_memberships`
--
ALTER TABLE `user_memberships`
  ADD CONSTRAINT `user_memberships_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `user_memberships_ibfk_2` FOREIGN KEY (`packageId`) REFERENCES `packages` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
