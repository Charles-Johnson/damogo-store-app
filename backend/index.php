    <?php
    /**
     * Created by IntelliJ IDEA.
     * User: charlie
     * Date: 2018-10-11
     * Time: 오후 6:00
     */
    use Kreait\Firebase\Factory;
    use Kreait\Firebase\ServiceAccount;
    require('./vendor/autoload.php');
    require ('./src/includes/function.php');
    require('./src/apidb.php');
    require_once('./src/ResultResponse.php');

    // set error handler will redirect all error message to outside log file
    set_error_handler('customErrorHandler');
    $result_response = new ResultResponse();

   //echo('<p>hello</p>');
// Login Id Validation
    $request_uri = explode('?', $_SERVER['REQUEST_URI'], 2);
    $route = $request_uri[0];
    $is_html = strpos($route,".html");


    $input ="";
    $inputStr = file_get_contents("php://input");  // Reading raw POST string input.
    logger(5,">>>>>>>>>>>>>>>>>>>>>>>INDEX.php<<<<<<<<<<<<<<<<<<<<<<<<");
    $input_method = "";
    $request_obj = json_decode('{}');
    logger(5, "inputStr:" . $inputStr);

    // TESTING purpose code block , should be removed after production
    // TODO : should be removed after testing
if(!$is_html){
    if(isset($inputStr)){
        $request_obj = json_decode($inputStr);
        $input_method = "php input";
    }else{
        // case :  multipart
        //convert POST to object undder request_obj
       $request_obj->route  = $_POST['route']??'';
       $request_obj->idToken  = $_POST['idToken']??'';
       $request_obj->params = json_decode($_POST['params']);
       $input_method = "multipart";
    }

    // $TOKEN_VALIDATION : global flag to use validation or not.
   if(false){
       logger(5,">>>> TEST ENVIRONMENT TOKEN");
       logger(5,json_encode($request_obj));

       $uid = $request_obj->idToken??'' ;
       $store_user_info = get_store_id_n_user_id_with_uid_test($uid, $dataConn);
       if(isset($store_user_info)){
           $request_obj->params->store_user_id = $store_user_info["store_user_id"] ;
           $request_obj->params->store_id = $store_user_info["store_id"] ;
       }else{
           $route = "/damogo_store/logout";
       }
    }

}//is html test version will be delted after testing

    logger(3, "route:".$route);

    logger(3,"SESSION CHECK");
    $login_routes = ["/damogo_store/login.html","/damogo_store/login"];
    if(!in_array($route, $login_routes)&&!$is_html){
        $session_id = isset($request_obj->session_id)?$request_obj->session_id:'';
        $device_id = isset($request_obj->device_id)?$request_obj->device_id:'';

        logger(5, "ession id : " . $session_id);

        $result_response = check_session($session_id,$device_id);
        logger(3, "SESSION CHECK ENDED ");
        if(!$result_response->isOKstatus()) {
            logger(3, "NOT OK");
            echo(json_encode($result_response));
            return;
        }else{
            logger(3, "apply user ");
            $store_user_info = $result_response->getData();
            logger(3,json_encode($store_user_info));
            $request_obj->params->store_user_id = $store_user_info["store_user_id"] ;
            $request_obj->params->store_id = $store_user_info["store_id"] ;
            logger(3,"store_user_id[".$store_user_info["store_user_id"]."]");
            logger(3,"store_id[".$store_user_info["store_id"]."]");
        }
    }

    switch ($route) {
        case '/damogo_store/login.html':
            require './src/view/firebase_login_example.html';
            break;
        case '/damogo_store/login':
            require './src/login.php';
            break;
        case '/damogo_store/store_product.html':
        case '/damogo_store/product.html':
            require './src/view/store_product.html';
            break;
        // Product Template page
        case '/damogo_store/product':
        case '/damogo_store/template':
            require './src/store_product.php';
            break;
        // Offer page
        case '/damogo_store/offer':
            require './src/store_offer.php';
            break;
        case '/damogo_store/offer.html':
            require './src/view/store_offer.html';
            break;
            // profile page
        case '/damogo_store/profile.html':
            require './src/view/store_profile.html'; //
            break;
        case '/damogo_store/profile':
            require './src/store_profile.php';
            break;

        case '/damogo_store/supply.html':
            require './src/view/store_supply.html';
            break;
        case '/damogo_store/supply':
            require './src/store_supply.php';
            break;
        case '/damogo_store/login.html':
            require './src/view/firebase_login_example.html';
            break;
        case '/damogo_store/logout':
            require './src/view/logout.html';
            break;
        // Everything else
        default:
            header('HTTP/1.0 404 Not Found');
            require './404.php';
            break;
    }

    function  assign_storeId_storeUserId ( $request_obj)
    {
        $input_var = $request_obj;

        if(!empty($input_var)) {
            if (!empty($input_var->store_id)) {
                $input_var->params->store_id = $input_var->store_id;
            } else {
                $input_var->params->store_id = !empty($input_var->param->store_id) ? $input_var->param->store_id : "";
            }

            if (!empty($input_var->store_user_id)) {
                $input_var->params->store_user_id = $input_var->store_user_id;
            } else {
                $input_var->params->store_user_id = !empty($input_var->param->store_user_id) ? $input_var->param->store_user_id : "";
            }
        }
        return $input_var;
    }
    ?>
