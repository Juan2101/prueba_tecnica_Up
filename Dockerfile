FROM ubuntu:22.04

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y \
    apache2 apache2-utils perl \
    libcgi-pm-perl libdbi-perl libdbd-pg-perl libjson-perl \
    && rm -rf /var/lib/apt/lists/*

RUN a2enmod cgi
RUN a2enmod rewrite

COPY apache-config.conf /etc/apache2/sites-available/000-default.conf

RUN mkdir -p /var/www/html/public_html/admin
RUN htpasswd -bc /var/www/html/public_html/admin/.htpasswd admin admin123

EXPOSE 80
CMD ["apachectl", "-D", "FOREGROUND"]