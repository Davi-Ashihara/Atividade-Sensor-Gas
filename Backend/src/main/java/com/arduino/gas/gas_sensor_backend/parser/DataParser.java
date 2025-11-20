package com.arduino.gas.gas_sensor_backend.parser; // CORRIGIDO

import com.arduino.gas.gas_sensor_backend.model.GasReadingDTO;
import java.util.Optional;

// Interface para parser de dados brutos
public interface DataParser {
    Optional<GasReadingDTO> parse(String rawData);
}