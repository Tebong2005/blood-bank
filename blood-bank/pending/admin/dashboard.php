<?php
session_start();
if(!isset($_SESSION["loggedin"]) || $_SESSION["loggedin"] !== true || $_SESSION["role"] !== 'admin') {
    header("location: ../login.php");
    exit;
}

require_once "../config/db.php";
$db = new Database();
$conn = $db->getConnection();

// Get counts for dashboard
$users_count = $conn->query("SELECT COUNT(*) FROM users")->fetchColumn();
$hospitals_count = $conn->query("SELECT COUNT(*) FROM hospitals")->fetchColumn();
$donors_count = $conn->query("SELECT COUNT(*) FROM donors")->fetchColumn();
$requests_count = $conn->query("SELECT COUNT(*) FROM blood_requests")->fetchColumn();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Admin Dashboard</title>
    <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <style>
        .sidebar {
            height: 100vh;
            background: #343a40;
        }
        .sidebar a {
            color: rgba(255,255,255,.5);
        }
        .sidebar a:hover {
            color: rgba(255,255,255,.75);
            text-decoration: none;
        }
        .sidebar .nav-item.active a {
            color: white;
        }
        .stat-card {
            border-left: 4px solid;
            margin-bottom: 20px;
        }
    </style>
</head>
<body>
    <div class="container-fluid">
        <div class="row">
            <!-- Sidebar -->
            <nav class="col-md-2 d-none d-md-block sidebar">
                <div class="sidebar-sticky pt-3">
                    <ul class="nav flex-column">
                        <li class="nav-item active">
                            <a class="nav-link" href="dashboard.php">
                                <i class="fas fa-tachometer-alt mr-2"></i>Dashboard
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="hospitals.php">
                                <i class="fas fa-hospital mr-2"></i>Hospitals
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="donors.php">
                                <i class="fas fa-hand-holding-heart mr-2"></i>Donors
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="requests.php">
                                <i class="fas fa-tint mr-2"></i>Blood Requests
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="users.php">
                                <i class="fas fa-users mr-2"></i>Users
                            </a>
                        </li>
                        <li class="nav-item mt-4">
                            <a class="nav-link" href="../logout.php">
                                <i class="fas fa-sign-out-alt mr-2"></i>Logout
                            </a>
                        </li>
                    </ul>
                </div>
            </nav>

            <!-- Main content -->
            <main role="main" class="col-md-9 ml-sm-auto col-lg-10 px-4">
                <div class="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                    <h1 class="h2">Dashboard</h1>
                    <div class="btn-toolbar mb-2 mb-md-0">
                        <div class="btn-group mr-2">
                            <button class="btn btn-sm btn-outline-secondary">Share</button>
                            <button class="btn btn-sm btn-outline-secondary">Export</button>
                        </div>
                    </div>
                </div>

                <!-- Stats Cards -->
                <div class="row">
                    <div class="col-md-3">
                        <div class="card stat-card border-left-primary">
                            <div class="card-body">
                                <h5 class="card-title">Users</h5>
                                <h2><?php echo $users_count; ?></h2>
                                <a href="users.php" class="btn btn-sm btn-primary">View All</a>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="card stat-card border-left-success">
                            <div class="card-body">
                                <h5 class="card-title">Hospitals</h5>
                                <h2><?php echo $hospitals_count; ?></h2>
                                <a href="hospitals.php" class="btn btn-sm btn-success">View All</a>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="card stat-card border-left-info">
                            <div class="card-body">
                                <h5 class="card-title">Donors</h5>
                                <h2><?php echo $donors_count; ?></h2>
                                <a href="donors.php" class="btn btn-sm btn-info">View All</a>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="card stat-card border-left-warning">
                            <div class="card-body">
                                <h5 class="card-title">Requests</h5>
                                <h2><?php echo $requests_count; ?></h2>
                                <a href="requests.php" class="btn btn-sm btn-warning">View All</a>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Recent Activity -->
                <div class="row mt-4">
                    <div class="col-md-12">
                        <div class="card">
                            <div class="card-header">
                                <h5>Recent Blood Requests</h5>
                            </div>
                            <div class="card-body">
                                <div class="table-responsive">
                                    <table class="table table-striped table-sm">
                                        <thead>
                                            <tr>
                                                <th>ID</th>
                                                <th>Patient</th>
                                                <th>Blood Type</th>
                                                <th>Hospital</th>
                                                <th>Status</th>
                                                <th>Date</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <?php
                                            $sql = "SELECT r.id, r.patient_name, r.blood_type, h.name as hospital_name, 
                                                   r.status, r.created_at 
                                                   FROM blood_requests r 
                                                   JOIN hospitals h ON r.hospital_id = h.id 
                                                   ORDER BY r.created_at DESC LIMIT 5";
                                            $stmt = $conn->query($sql);
                                            while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                                                echo "<tr>";
                                                echo "<td>" . $row['id'] . "</td>";
                                                echo "<td>" . $row['patient_name'] . "</td>";
                                                echo "<td>" . $row['blood_type'] . "</td>";
                                                echo "<td>" . $row['hospital_name'] . "</td>";
                                                echo "<td><span class='badge badge-" . 
                                                    ($row['status'] == 'pending' ? 'warning' : 
                                                     ($row['status'] == 'fulfilled' ? 'success' : 'danger')) . "'>" . 
                                                    ucfirst($row['status']) . "</span></td>";
                                                echo "<td>" . date('M d, Y', strtotime($row['created_at'])) . "</td>";
                                                echo "<td>
                                                        <a href='request_view.php?id=" . $row['id'] . "' class='btn btn-sm btn-info'>View</a>
                                                      </td>";
                                                echo "</tr>";
                                            }
                                            ?>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    </div>
</body>
</html>