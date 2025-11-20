package com.arduino.gas.gas_sensor_backend.parser;

import com.arduino.gas.gas_sensor_backend.model.GasReadingDTO;
import org.springframework.stereotype.Component;

import java.util.Optional;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

// Parser para interpretar os logs recebidos do Arduino
@Component
public class ArduinoLogParser implements DataParser {

    // Regex ajustado para ser mais flexível com espaços
    private static final Pattern PATTERN = Pattern.compile("Gas PPM:\\s*(\\d+)");

    // Método para parsear a string bruta e extrair a leitura de gás
    @Override
    public Optional<GasReadingDTO> parse(String rawData) {
        if (rawData == null || rawData.isEmpty())
            return Optional.empty();

        // Tenta encontrar o padrão no log
        try {
            Matcher matcher = PATTERN.matcher(rawData);
            if (matcher.find()) {
                String numeroEmTexto = matcher.group(1);
                double valor = Double.parseDouble(numeroEmTexto);

                // DEBUG: Mostra que o Java entendeu o número
                System.out.println("✅ PARSER SUCESSO: Convertido para " + valor);

                return Optional.of(new GasReadingDTO(valor));
                // Retorna o DTO com a leitura de gás
            } else {
                // DEBUG: Mostra se o Regex falhou
                System.out.println("❌ PARSER FALHOU: Não achou padrão 'Gas PPM:' em: " + rawData);
            }
        } catch (Exception e) {
            System.err.println("Erro no parser: " + e.getMessage());
        }
        return Optional.empty();
    }
}