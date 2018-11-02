<?php
/**
 * Created by IntelliJ IDEA.
 * User: charlie
 * Date: 2018-10-23
 * Time: 오후 12:59
 */

$DEBUG_LEVEL = 5;
$LOGFILE_NAME = "./log/php_out.log";
$ERROR_LOG_FILE_NAME = "./log/php_eror.log";
$SALT = "damogo";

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



