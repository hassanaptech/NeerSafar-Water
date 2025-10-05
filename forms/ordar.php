<?php
include 'config.php'; // make sure mysqli_connect is in this file
session_start();

$sr = 0;
$rs = mysqli_query($conn, "SELECT * FROM orders"); // yaha apna query likho

while ($itemdata = mysqli_fetch_assoc($rs)) {
    $sr++;
?>
  <tr>
    <td><?= $sr ?></td>
    <td><?= $itemdata['name'] ?></td>
    <td><?= $itemdata['email'] ?></td>
    <td><?= $itemdata['phone'] ?></td>
    <td><?= $itemdata['address'] ?></td>
    <td><?= $itemdata['water_type'] ?></td>
    <td><?= $itemdata['quantity'] ?></td>
    <td><?= $itemdata['message'] ?></td>
    <td><a href="edit-item.php?id=<?= $itemdata['id'] ?>"><i class="fa-regular fa-pen-to-square"></i></a></td>
    <td><a href="delete-data.php?delid=<?= $itemdata['id'] ?>"><i class="fa-regular fa-trash-can"></i></a></td>
  </tr>
<?php
}

if (isset($_POST['btnAdd'])) {
    $userid      = $_POST['Userid'] ?? null;
    $name        = $_POST['name'];
    $user_email  = $_POST['email'];
    $phone_number= $_POST['phone'];
    $address     = $_POST['address'];
    $water_type  = $_POST['water_type'];
    $quantity    = $_POST['quantity'];
    $message     = $_POST['message'];

    $query = "INSERT INTO `orders`
              (`Userid`,`name`,`email`,`phone`,`address`,`water_type`,`quantity`,`message`) 
              VALUES 
              ('$userid','$name','$user_email','$phone_number','$address','$water_type','$quantity','$message')";

    $result = mysqli_query($conn, $query);

    if ($result) {
        echo "<script>alert('Item added'); window.location.href='register.php';</script>";
    } else {
        echo "<script>alert('Error: " . mysqli_error($conn) . "');</script>";
    }
}
?>
