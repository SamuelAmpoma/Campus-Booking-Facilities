# Demo backend (Campus Booking Facility)

This is the Spring Boot backend for the Campus Booking Facility demo.

Run locally:

1. Ensure JDK 17 is installed and `java`/`javac` are on PATH.
2. From this folder run:

```bash
./mvnw.cmd spring-boot:run
```

By default the app runs on port `8080` and serves these endpoints used by the frontend:

- `GET /facilities`
- `GET /facilities/{id}`
- `GET /bookings`
- `POST /bookings`
- `PUT /bookings/{id}`
- `DELETE /bookings/{id}`
- `GET /availability?facilityId=...&date=YYYY-MM-DD&start=HH:MM:SS&end=HH:MM:SS`

H2 console is enabled at `/h2-console` (JDBC URL: `jdbc:h2:mem:demo`).

This backend is configured to allow requests from the frontend at `http://localhost:3000`.
