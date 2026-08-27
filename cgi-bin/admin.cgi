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

my $method = $ENV{'REQUEST_METHOD'};

my $json_text = $cgi->param('POSTDATA') || $cgi->param('PUTDATA');
if (!$json_text && $ENV{'CONTENT_LENGTH'}) {
    read(STDIN, $json_text, $ENV{'CONTENT_LENGTH'});
}
my $data = $json_text ? decode_json($json_text) : {};

if ($method eq 'GET') {
    my $alumnos = lib::DataAccess::get_alumnos();
    print encode_json($alumnos);
} 
elsif ($method eq 'POST') {
    print encode_json(lib::DataAccess::insert_alumno($data));
} 
elsif ($method eq 'PUT') {
    my $id = $data->{id};
    print encode_json(lib::DataAccess::update_alumno($id, $data));
} 
elsif ($method eq 'DELETE') {
    my $id = $cgi->param('id');
    print encode_json(lib::DataAccess::delete_alumno($id));
}