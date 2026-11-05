# Math-Physics Tutor PHP Stack

This folder contains a simple PHP + Apache + MariaDB starter project for the Math-Physics Tutor application.

## Development environment

- IDE: PhpStorm
- Web server: Apache + PHP 8.x
- Database: MariaDB 10.11+

## Setup

1. Install Apache with PHP and enable the `pdo_mysql` extension.
2. Install MariaDB and create the database name `math_physics_tutor`.
3. Import the schema:
   `mysql -u root -p < database/schema.sql`
4. Copy `.env.example` to `.env` and update the database values if needed.
5. Add a vhost using `apache-vhost.conf`.
6. Open the project in PhpStorm and start the local Apache server.

Example Apache vhost:

```apache
<VirtualHost *:80>
    ServerName math-tutor.local
    DocumentRoot "C:/Users/salin/math-physics-tutor/php-stack/public"

    <Directory "C:/Users/salin/math-physics-tutor/php-stack/public">
        Options Indexes FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>
</VirtualHost>
```

Then open:
`http://math-tutor.local/`

## Included code

- `public/index.php` – main application dashboard
- `public/api.php` – API layer for subjects, auth, and progress
- `app/Database.php` – PDO connection setup
- `app/AuthService.php` – registration and login logic
- `app/SubjectService.php` – subject and topic access logic
- `app/ProgressService.php` – progress tracking logic
- `database/schema.sql` – MariaDB schema

## API examples

- `GET /api.php?action=subjects`
- `POST /api.php?action=register`
- `POST /api.php?action=login`
- `GET /api.php?action=topics&subject_id=1`
- `GET /api.php?action=progress&user_id=1`

## Notes

This is a practical starter implementation that can be extended with a richer UI, AI tutoring logic, and teacher/admin dashboards.
