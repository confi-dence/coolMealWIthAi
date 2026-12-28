FROM eclipse-temurin:25-jdk-alpine AS build
WORKDIR /app
COPY . .
RUN chmod +x mvnw && ./mvnw clean package -DskipTests

FROM eclipse-temurin:25-jre-alpine
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 3000
ENTRYPOINT ["sh", "-c", "java -XX:TieredStopAtLevel=1 -XX:MaxRAMPercentage=60 -Dserver.port=${PORT:-3000} -jar app.jar"]
#FROM eclipse-temurin:25-jdk-alpine AS build
#WORKDIR /app
#COPY . .
#RUN chmod +x mvnw && ./mvnw clean package -DskipTests
#
#FROM eclipse-temurin:25-jre-alpine
#WORKDIR /app
#COPY --from=build /app/target/*.jar app.jar
#EXPOSE 8080
#ENTRYPOINT ["sh", "-c", "java -Dserver.port=${PORT:-8080} -jar app.jar"]
