<?php

define("HOSTNAME", "localhost");
define("DBNAME", "damogo");
define("DBUSER", "damogo_su");
define("DBPASS", "damogo_su");

/* Defining DB Handler */
try{
    $dataConn = new PDO("mysql:host=".HOSTNAME.";dbname=".DBNAME, DBUSER, DBPASS);
    $dataConn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $dataConn->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    $dataConn->setAttribute(PDO::ATTR_EMULATE_PREPARES, false);  // Keeps int fields as numbers and varchars as strings.
}
catch(PDOException $e){
    $error = $e->getMessage();

    $returnObj = new stdClass();
    $returnObj->status = "ERROR";
    $returnObj->message = $error;

    echo(json_encode($returnObj));
    exit();  // Not sure if smelly, but it does the business.
}

$error = "";

?>