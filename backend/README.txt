## Apache Configuration
# Steps of route all request to index.php
1. 'LoadModule rewrite_module modules/mod_rewrite.so' should be enabled in 'apache/config/httpd.conf'
2. create .htaccess file in the same folder where index.php is stored.
3. inside .htaccess file

            RewriteEngine on
            RewriteRule ^.*$    index.php [L]
4.
