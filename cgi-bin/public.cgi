#!/usr/bin/perl
use strict;
use warnings;
use CGI;
use JSON;
use FindBin;
use lib "$FindBin::Bin";
use lib::DataAccess;

my $cgi = CGI->new;
print $cgi->header(-type => 'application/json', -charset => 'utf-8');

my $method = $ENV{'REQUEST_METHOD'} || 'GET';
my $action = $cgi->param('action') || '';

if ($method eq 'GET' && $action eq 'carreras') {
    eval {
        my $carreras = lib::DataAccess::get_carreras();
        print encode_json($carreras);
    };
    if ($@) {
        print encode_json({ error => "Error de DB: $@" });
    }
} 
elsif ($method eq 'POST') {
    my $json_text = $cgi->param('POSTDATA') || join("", <STDIN>);
    my $data = decode_json($json_text);
    
    my $result = lib::DataAccess::insert_alumno($data);
    print encode_json($result);
} else {
    print encode_json({error => "Metodo no soportado"});
}