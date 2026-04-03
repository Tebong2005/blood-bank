<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="SYSTEM_TRACKING/style.css">
</head>
<body>

<?php
require('connection.php');
// If form submitted, insert values into the database.
if (isset($_REQUEST['name'])){
        // removes backslashes
	$name = stripslashes($_REQUEST['name']);
        //escapes special characters in a string
	$name = mysqli_real_escape_string($con,$name); 
	$email = stripslashes($_REQUEST['email']);
	$email = mysqli_real_escape_string($con,$email);
	$password = stripslashes($_REQUEST['password']);
	$password = mysqli_real_escape_string($con,$password);
	$trn_date = date("Y-m-d H:i:s");
        $query = "INSERT into `users` (name, email, password, trn_date)
VALUES ('$name', '$email', '".md5($password)."', '$trn_date')";
        $result = mysqli_query($con,$query);
        if($result){
            echo "<div class='form'>
<h3>You are registered successfully.</h3>
<br/>Click here to <a href='index.php'>Login</a></div>";
        }
    }else{
?>
     <!-- Sign Up Form -->
 <div class="container">
    <div class="form-container">
        <h2>Sign Up</h2>
        <form  action="" method="post" name="login">
          <label for="signupName">Name:</label>
          <input type="text" id="signupName" name="name" required>
          
          <label for="signupEmail">Email:</label>
          <input type="email" id="signupEmail" name="email" required>
          
          <label for="signupPassword">Password:</label>
          <input type="password" id="signupPassword" name="password" required>
          
          <button type="submit">Sign Up</button>
          <p>Already have an account? <a href="index.php" id="">Login</a></p>
        </form>
      </div>
 </div>
 <?php } ?>
</body>
</html>