package com.arduino.gas.gas_sensor_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class GasSensorBackendApplication {
	//função principal que inicia a aplicação Spring Boot, deve estar presente no root package
	public static void main(String[] args) {
		SpringApplication.run(GasSensorBackendApplication.class, args);
	}

}
