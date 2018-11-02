    <?php
    /**
     * Created by IntelliJ IDEA.
     * User: charlie
     * Date: 2018-10-11
     * Time: 오후 6:00
     */
    require ('./src/includes/function.php');
    require('./src/apidb.php');
    //session_start();
    set_error_handler('customErrorHandler');
    echo($foo);

   //echo('<p>hello</p>');

    $input ="";
    $inputStr = file_get_contents("php://input");  // Reading raw POST string input.
    if ($inputStr !== "") $jsonObj = json_decode($inputStr);  // String to Object.
    $request_uri = explode('?', $_SERVER['REQUEST_URI'], 2);
    //TODO : cleanse the query string for XSS,
    logger(5,$request_obj->user_id);
    $after_cleansing = (cleanse_req($inputStr)); // $after_cleansing['status'] is C then going forward , unless return error page
    $request_obj = json_decode($after_cleansing["request"]) ;
    $request_obj = assign_storeId_storeUserId($request_obj);
    logger(5,json_encode($request_obj));

    // Logging input to external file.
    //TODO: URI regular expression parsing into differnt page call such as all of uri ending with 'api_store' goes to api_store.php

    logger(3, $request_uri[0]);

    switch ($request_uri[0]) {
        case '/damogo_store/':
            require './src/login.html';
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
                $input_var->param->store_id = $input_var->store_id;
            } else {
                $input_var->param->store_id = !empty($input_var->param->store_id) ? $input_var->param->store_id : "";
            }

            if (!empty($input_var->store_user_id)) {
                $input_var->param->store_user_id = $input_var->store_user_id;
            } else {
                $input_var->param->store_user_id = !empty($input_var->param->store_user_id) ? $input_var->param->store_user_id : "";
            }
        }
        return $input_var;
    }


    //} // if-else session logged in check
    ?>
