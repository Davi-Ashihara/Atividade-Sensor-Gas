package com.arduino.gas.gas_sensor_backend.service; // CORRIGIDO

import com.arduino.gas.gas_sensor_backend.model.GasReadingDTO; // CORRIGIDO
import com.fazecast.jSerialComm.SerialPort;
import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.InputStream;
import java.util.Scanner;
import com.arduino.gas.gas_sensor_backend.handler.GasWebSocketHandler;
import com.arduino.gas.gas_sensor_backend.parser.DataParser;
import tools.jackson.databind.ObjectMapper;

@Service
public class ArduinoSerialService {

    private final GasWebSocketHandler webSocketHandler;
    private final DataParser dataParser;
    private final ObjectMapper objectMapper;

    private SerialPort comPort;
    private boolean isRunning = true;

    @Value("${arduino.port:COM3}")
    private String portName;

    public ArduinoSerialService(GasWebSocketHandler webSocketHandler,
            DataParser dataParser,
            ObjectMapper objectMapper) {
        this.webSocketHandler = webSocketHandler;
        this.dataParser = dataParser;
        this.objectMapper = objectMapper;
    }

    @PostConstruct
    public void init() {
        System.out.println("Procurando porta serial: " + portName);
        try {
            comPort = SerialPort.getCommPort(portName);
            comPort.setBaudRate(9600);
            comPort.setComPortTimeouts(SerialPort.TIMEOUT_READ_SEMI_BLOCKING, 0, 0);

            if (comPort.openPort()) {
                System.out.println("Arduino CONECTADO na porta " + portName);
                lerDadosEmBackground();
            } else {
                System.err.println("ERRO: Nao foi possivel abrir a porta " + portName);
            }
        } catch (Exception e) {
            System.err.println("Erro ao inicializar serial: " + e.getMessage());
        }
    }

    private void lerDadosEmBackground() {
        new Thread(() -> {
            try (InputStream in = comPort.getInputStream(); Scanner scanner = new Scanner(in)) {

                while (isRunning && scanner.hasNextLine()) {
                    String linhaRecebida = scanner.nextLine();
                    dataParser.parse(linhaRecebida).ifPresent(this::enviarParaFrontend);
                }
            } catch (Exception e) {
                e.printStackTrace();
            }
        }).start();
    }

    private void enviarParaFrontend(GasReadingDTO dto) {
        try {
            String json = objectMapper.writeValueAsString(dto);
            webSocketHandler.broadcast(json);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    @PreDestroy
    public void cleanup() {
        isRunning = false;
        if (comPort != null) {
            comPort.closePort();
        }
    }
}
