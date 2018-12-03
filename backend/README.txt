## Apache Configuration
# Steps of route all request to index.php
1. 'LoadModule rewrite_module modules/mod_rewrite.so' should be enabled in 'apache/config/httpd.conf'
2. create .htaccess file in the same folder where index.php is stored.
3. inside .htaccess file

            RewriteEngine on
            RewriteRule ^.*$    index.php [L]

# log
1. php_out.log : will print out debuggin information which is set by logger function in function.php
2. php_error.log : will print out PHP error message excluding E_ERROR, E_PARSE, E_CORE_ERROR, E_CORE_WARNING,
 E_COMPILE_ERROR, E_COMPILE_WARNING, and most of E_STRICT raised in the file where set_error_handler() is called.

 #composer setting for firebase

 #setting for remote server


## setting php in intellij
REF https://confluence.jetbrains.com/display/PhpStorm/Installing+and+Configuring+XAMPP+with+PhpStorm+IDE
1. File | Setting | Language&Framework | PHP
1.1 set project configuration
 development Environment
 PHP Langauge level :
 Interpreter : XAMPP php exectuable folder

 2. Integerating Apache Server on Intellij
 2.0 intellij  File | Settings | Deployment
 2.1 Add server
 2.1.1 Name : XAMPP damogo_store
 2.1.2 Type : Local or mounted folder
 2.1.3 Upload/download project file : folder name
 2.1.4 Browser file on server : Web server root URL : http://localhost
 2.1.5 confirm on remote
 2.2 Mappting <tab>
 2.2.1 Local Path : local project folder where backend source resides
 2.2.2 Deployment path : /
 2.2.3 Web Path : /

 3. DataBase
 1. DataSource Properties on left tools windows(Enable tools View , check tools windows)
 2. Add a new Datasource

4. install composer
4.1. install composer
4.1.1 php composer-setup.php --install-dir=bin --filename=composer
4.1.1.a alter( intellij )
4.1.2 make sure composer.json an dcomposer phar in the same directory
4.2. install firebase library for php
4.2.1 composer require kreait/firebase-php ^4.9.0 ( there is a bug below this version )
4.2.2 confirm following files and folder ( composer.json , composer.lock, vendor/)


5. id
crycharlie/MkJDn9L8g8Pt
smilingkis@gmail.com/qwe123



