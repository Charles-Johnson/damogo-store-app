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