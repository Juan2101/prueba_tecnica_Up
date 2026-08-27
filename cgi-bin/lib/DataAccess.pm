package lib::DataAccess;
use strict;
use warnings;
use DBI;

sub db_connect {
    my $dsn = "DBI:Pg:dbname=inscripciones_db;host=db";
    return DBI->connect($dsn, "admin_db", "1234", { RaiseError => 1, AutoCommit => 1, pg_enable_utf8 => 1 });
}

sub get_carreras {
    my $dbh = db_connect();
    my $sth = $dbh->prepare("SELECT id, nombre FROM carreras ORDER BY nombre");
    $sth->execute();
    return $sth->fetchall_arrayref({});
}

sub insert_alumno {
    my ($data) = @_;
    my $dbh = db_connect();
    
    my $check = $dbh->prepare("SELECT id FROM alumnos WHERE email = ?");
    $check->execute($data->{email});
    if ($check->fetchrow_hashref) {
        return { success => 0, error => "El alumno ya esta inscripto con este email." };
    }

    my $sth = $dbh->prepare("INSERT INTO alumnos (nombre, email, telefono, nacionalidad, carrera_id) VALUES (?, ?, ?, ?, ?)");
    eval {
        $sth->execute($data->{nombre}, $data->{email}, $data->{telefono}, $data->{nacionalidad}, $data->{carrera_id});
    };
    if ($@) {
        return { success => 0, error => "Error al guardar en la base de datos." };
    }
    return { success => 1 };
}

sub get_alumnos {
    my $dbh = db_connect();
    my $sth = $dbh->prepare("
        SELECT a.id, a.nombre, a.email, a.telefono, a.nacionalidad, a.carrera_id, c.nombre as carrera_nombre 
        FROM alumnos a 
        LEFT JOIN carreras c ON a.carrera_id = c.id 
        ORDER BY a.id DESC
    ");
    $sth->execute();
    return $sth->fetchall_arrayref({});
}

sub update_alumno {
    my ($id, $data) = @_;
    my $dbh = db_connect();
    my $sth = $dbh->prepare("UPDATE alumnos SET nombre=?, email=?, telefono=?, nacionalidad=?, carrera_id=? WHERE id=?");
    eval {
        $sth->execute($data->{nombre}, $data->{email}, $data->{telefono}, $data->{nacionalidad}, $data->{carrera_id}, $id);
    };
    return $@ ? { success => 0, error => $@ } : { success => 1 };
}

sub delete_alumno {
    my ($id) = @_;
    my $dbh = db_connect();
    my $sth = $dbh->prepare("DELETE FROM alumnos WHERE id=?");
    $sth->execute($id);
    return { success => 1 };
}

1;