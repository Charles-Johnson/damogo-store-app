<?php
    $input = "";

    $inputStr = file_get_contents("php://input");  // Reading raw POST string input.

    file_put_contents("apistuff.log", $inputStr.PHP_EOL, FILE_APPEND);  // Logging input to external file.

    if ($inputStr !== "") $jsonObj = json_decode($inputStr);  // String to Object.

    if (isset($jsonObj)) {  // Was object created?
        if (isset($jsonObj->service)) {  // Does the person property exist in the object?
            if ($jsonObj->service === "getUsers") {

                require('apidb.php');  // Get db connection.

                $sth = $dataConn->prepare("SELECT `first_name`  FROM `store_user`");  // Prepare statement.
                $sth->execute();  // Execute the query statement.
                $rows = $sth->fetchAll(PDO::FETCH_ASSOC);  // Format results into an array.

                // Process all the results from the db.
                $newResults = [];  // Storing into an associative array.
                for($i = 0; $i < count($rows); $i++) {
                    $thisRow = $rows[$i];

                    // $thisObj = new stdClass();
                    $thisObj = [];
                    $thisObj['first_name'] = $thisRow['first_name'];
                    $newResults[] = $thisObj;
                }

                echo (json_encode($newResults));
            }
        }
    }


    // file_put_contents("apistuff.log", json_encode($_REQUEST).PHP_EOL, FILE_APPEND);

    // if (isset($_REQUEST['person']) && $_REQUEST['person'] !== "") {
    //     $input = $_REQUEST['person'];
    // }
    // else header("Location: errpage.html");

    // echo("Person is:" . $_REQUEST['person'] . PHP_EOL);
    
    // if ($input !== "") echo ('{"status": "OK"}');
    // else echo ('{"status": "ERROR", "message" : "You suck."}');

?>