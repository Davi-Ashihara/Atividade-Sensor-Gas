package com.arduino.gas.gas_sensor_backend.model;

//
public class GasReadingDTO {
    // O frontend espera receber um JSON com a chave "gasDensity"
    private double gasDensity;

    // Construtor
    public GasReadingDTO(double gasDensity) {
        this.gasDensity = gasDensity;
    }

    // Getter
    public double getGasDensity() {
        return gasDensity;
    }

    // O Jackson (biblioteca JSON) usa os Getters para criar o JSON
}