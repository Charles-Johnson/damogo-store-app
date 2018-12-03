<?php
require ( dirname(__DIR__).'/config/config.php');
/* Defining DB Handler */
$dataConn;
//mysql:host=127.0.0.1;port=3306;dbname=mysql;charset=utf8'
try{
    $dataConn = new PDO("mysql:host=".HOSTNAME.";dbname=".DBNAME.";port=".PORT, DBUSER, DBPASS);
    $dataConn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_WARNING);
    $dataConn->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    $dataConn->setAttribute(PDO::ATTR_EMULATE_PREPARES, false);  // Keeps int fields as numbers and varchars as strings.
}
catch(PDOException $e){
    $error = $e->getMessage();

    $returnObj = new stdClass();
    $returnObj->status = "ERROR";
    $returnObj->message = $error;

    logger(3,json_encode($returnObj));
    exit();  // Not sure if smelly, but it does the business.
}

$error = "";

?>