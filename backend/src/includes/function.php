<?php
/**
 * Created by IntelliJ IDEA.
 * User: charlie
 * Date: 2018-10-23
 * Time: 오후 12:59
 */

$DEBUG_LEVEL = 5;
$LOGFILE_NAME = "./log/php_out.log";
$ERROR_LOG_FILE_NAME = "./log/php_error.log";
$SALT = "damogo";
$TOKEN_VALIDATION_FLAG = false;
define("IMAGE_PATH","/damogo_store/public/images/");
/**
 * Logging to  $LOGFILE_NAME.
 * Format of log string
 * [IP ADDRESS][DATE][LOG_LEVEL][FILE_NAME][LINE_NUMBER]:content
 * ex)
 * [::1][2018-10-25 20:48:30][INFO][register.php][31]:test
 * @param $in_debug_level 0-5 level of debug
 * @param $content
 */
function logger($in_debug_level, $content){
    global $LOGFILE_NAME, $DEBUG_LEVEL;
    $in_debug_level = $in_debug_level>5 ? 5:$in_debug_level;
    $in_debug_level = $in_debug_level<0 ? 0:$in_debug_level;
    $log_levels=["FATAL","ERROR","WARN ","INFO ","DEBUG","ALL  "];

    $backtrace = [];
    $backtrace =  debug_backtrace(2);
    // only matches with php extension of the file
    $matches = [];
    preg_match("([a-z0-9_]+?.php)",$backtrace[0]['file'],$matches);

    $line_number = $backtrace[0]["line"];
    $formatString = sprintf("[%s][%s][%s][%s][%d]:%s",$_SERVER['REMOTE_ADDR']
        ,date('Y-m-d H:i:s',time()), $log_levels[$in_debug_level],$matches[0],$line_number,$content );
    if( $in_debug_level <=  $DEBUG_LEVEL )
        file_put_contents($LOGFILE_NAME, $formatString.PHP_EOL,FILE_APPEND|FILE_USE_INCLUDE_PATH);
}

function cleanse_req($request_string){
    $clean_req_array = [];
    $clean_req_array["status"] = "C"; //  C: clean state, D: dirty state
    $clean_req_array["request"] = $request_string;
    // $request_array;

    return $clean_req_array;
}

/**
 * Create a complete global unique id
 * @return string
 */
function get_GUID(){
    if (function_exists('com_create_guid') === true){
        return trim(com_create_guid(), '{}');
    }
    return sprintf('%04X%04X-%04X-%04X-%04X-%04X%04X%04X', mt_rand(0, 65535), mt_rand(0, 65535), mt_rand(0, 65535), mt_rand(16384, 20479), mt_rand(32768, 49151), mt_rand(0, 65535), mt_rand(0, 65535), mt_rand(0, 65535));
}


/**
 * Retrieve a store_user_id and sotre_id which was stored in session table.
 *
 * @param $hashed_session_token
 * @param PDO $dataConn
 * @return mixed Array consisting {"store_user_id": integer, "store_id":integer}
 */
function get_store_id_n_user_id($hashed_session_token, PDO $dataConn){
   $sql =  "SELECT ss.store_id as store_id, ss.store_user_id as store_user_id
            FROM damogo.store_session ss
            WHERE hashed_id = :hashed_id
            LIMIT 1";

   //bind
    $stmt = $dataConn->prepare($sql);
    $stmt->bindParam(":hashed_id", $hashed_session_token);
    $stmt->execute();
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    $stmt = null;
    $sql = null;
    return $row;
}
function get_store_id_n_user_id_with_uid($uid, PDO $dataConn){
    logger(5,"get_store_id_n user with uid");
    logger(5,"uid[".$uid."]");
   $sql =  "SELECT ss.store_id as store_id, ss.store_user_id as store_user_id, ss.action_time, ss.last_activity
            FROM damogo.store_session ss
            WHERE ss.hashed_id= :uid
            LIMIT 1";

   //bind
    $stmt = $dataConn->prepare($sql);
    $stmt->bindParam(":uid", $uid);
    $stmt->execute();
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    logger(5,"row".json_encode($row));
    $stmt = null;
    $sql = null;
    return $row;
}
function get_store_id_n_user_id_with_uid_test($uid, PDO $dataConn){
    logger(5,"get_store_id_n user with uid");
    logger(5,"uid[".$uid."]");
   $sql =  "SELECT ss.store_id as store_id, ss.store_user_id as store_user_id
            FROM damogo.store_user ss
            WHERE ss.fb_uid= :uid
            LIMIT 1";

   //bind
    $stmt = $dataConn->prepare($sql);
    $stmt->bindParam(":uid", $uid);
    $stmt->execute();
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    logger(5,"row".json_encode($row));
    $stmt = null;
    $sql = null;
    return $row;
}


// validation
function validate_date_format( $date, $format = 'Y-m-d')
{
    $temp_date = DateTime::createFromFormat($format,$date);
    return $temp_date && $temp_date->format($format) === $date;
}

function customErrorHandler( $errno, $errstr, $errfile, $errline)
{
    global $ERROR_LOG_FILE_NAME;
    $defined_constants = get_defined_constants();
    $formatString = sprintf("[%s][%s][%s][%s][%d]:%s",'PHP'
        ,date('Y-m-d H:i:s',time()), array_search($errno, $defined_constants),$errfile,$errline,$errstr );
    file_put_contents($ERROR_LOG_FILE_NAME, $formatString.PHP_EOL,FILE_APPEND|FILE_USE_INCLUDE_PATH);

}

/**
 * input of this file assumed to be $_FILE ['image']
 * this will return file path and name for database.
 * for default image file will be saved when no image file is uploaded
 * When it is empty should return default value
 * @param array  $file
 * @return file_path if it process correclty ; ELSE ; it will return ResultResponse Object
 */
function get_file_path( $file, string $table_name, string $store_id, string $file_name)
{
    global $result_response;
    $result_response->clearAll();
    $file_path= "";
    $destination = IMAGE_PATH;


    if(!isset($file)) {
       logger(1,"File is nto attached");

       // return
       switch($table_name) {
           case "product":
               $file_path = "product/default_product.jpg";
               break;
           case "store":
               $file_path ="store/default_store.jpg";
               break;
           default:
               $file_path ="";
       }
       return $destination = $destination.$file_path;
    }

    // Maximum file size is set in php.ini
    // default maximum file size is 2Mb
    if($file['error'] !== 0 ){
        if($file['error'] === UPLOAD_ERR_INI_SIZE){
            logger(1,"Max Upload Size Exceeded") ;
            $result_response->setStatus("ERR_05");
            $result_response->setMessage("Max Upload Size Exceeded");
            return $result_response;
        }
       logger(1,"Image Uploading Error") ;
       $result_response->setStatus("ERR_05");
       $result_response->setMessage("Image uploading Error");
       return $result_response;
    }

   if(!file_exists($file['tmp_name'])) {
       logger(1,"File Not Uploaded on The Server") ;
       $result_response->setStatus("ERR_05");
       $result_response->setMessage("File Not Uploaded on The Server");
       return $result_response;
   }

   $max_file_size = 2 * 10e7 ;// max size : 20Megabytes
//    if($file['size'] > $max_file_size){
//        logger(1,"Max File Size Exceeded") ;
//        $result_response->setStatus("ERR_05");
//        $result_response->setMessage("Max File Size Exceeded");
//        return $result_response;
//    }

    $image_data = getimagesize($file['tmp_name']);
    if(!$image_data){
        logger(1,"Invalid Image") ;
        $result_response->setStatus("ERR_05");
        $result_response->setMessage("Invalid Image");
        return $result_response;
    }

    //validate mime type
    $mimeType = $image_data['mime'];
    $allowedMimeType = ['image/jpeg','image/jpg','image/png','image/gif'];
    if(!in_array($mimeType,$allowedMimeType)){
        logger(1,"Invalid mime type: ".$mimeType) ;
        $result_response->setStatus("ERR_05");
        $result_response->setMessage("Invalid mime type");
        return $result_response;
    }

    $file_extension = strtolower(pathinfo($file['name'],PATHINFO_EXTENSION));
//    $file_name =  's'.$store_id.'t'.round(microtime(true)).'.'.$file_extension;
    $file_name = $file_name.'.'.$file_extension;
    $path_folder = IMAGE_PATH.$table_name."/".$store_id;
    if(!file_exists($path_folder)){
        mkdir($_SERVER['DOCUMENT_ROOT'].$path_folder);
    }
    $path = $path_folder."/".$file_name;
    $destination = $_SERVER['DOCUMENT_ROOT'].$path;

    if(!move_uploaded_file($file['tmp_name'],$destination)){
        logger(1,"Error while moving the uploaded file") ;
        $result_response->setStatus("ERR_05");
        $result_response->setMessage('Error while moving the uploaded file');
        return $result_response;
    }
    return $path;
}

/**
 *  Will return its result as ResultResponse object after checking validity of session.
 * It will accept session id and device id as parameters and hash with SHA256  and compare it in the database
 * @param $session_id
 * @param $device_id
 * @return ResultResponse
 */
function check_session($session_id,$device_id){
    global $dataConn;
    $result_response = new ResultResponse() ;

    logger(3, ">>>>  check Session");
    logger(3, "SessionID:".$session_id);
    logger(3, "DeviceID:".$device_id);

    $hashed_id  = hash('sha256',$device_id.$session_id);
    logger(5, ">>HashedId:" . $hashed_id);
    try{
        $sql =
            "SELECT hashed_id, store_id, store_user_id, device_id
            FROM store_session
            WHERE hashed_id = :hashed_id AND NOW() < store_session.expire_datetime
            AND valid =1
            LIMIT 1";

       $stmt = $dataConn->prepare($sql);
       $stmt->bindParam(":hashed_id",$hashed_id);

       $stmt->execute();
       $row = $stmt->fetch(PDO::FETCH_ASSOC);

       if($row){
          $result_response->setSuccessful("CHECk SESSION SUCCESS") ;
          $result_response->setData($row);
       }else{
           $result_response->setLoginError("SESSION TIMEOUT");

       }
    }catch(Exception $ex){
        logger(1,$ex->getMessage());
        $result_response->setPDOError();
    }
    return $result_response;
}

/**
 * Invalidate session id by setting valid value to 0
 * @param $session_id
 */
function invalidate_session ($session_id){
    global $dataConn;
    try {
        $sql = "UPDATE store_session SET valid = 0 WHERE hashed_id = :session_id;";
        $stmt = $dataConn->prepare($sql);
        $stmt->bindParam(":session_id", $session_id);
        $stmt->execute();
    }catch(Exception $ex){
        logger(1, $ex->getMessage());
    }

}


