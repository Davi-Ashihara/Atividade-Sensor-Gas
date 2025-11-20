package com.arduino.gas.gas_sensor_backend.config;

import com.arduino.gas.gas_sensor_backend.handler.GasWebSocketHandler;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.WebSocketConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketHandlerRegistry;

// Configuração WebSocket para o backend
@Configuration
@EnableWebSocket
public class WebSocketConfig implements WebSocketConfigurer {

    // Injeção do handler WebSocket
    private final GasWebSocketHandler gasWebSocketHandler;

    // Construtor para injeção de dependência
    public WebSocketConfig(GasWebSocketHandler gasWebSocketHandler) {
        this.gasWebSocketHandler = gasWebSocketHandler;
    }

    // Registro dos handlers WebSocket
    @Override
    public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
        // O segredo está aqui: "/data" é o endereço e "*" libera a conexão
        // de qualquer origem (útil para desenvolvimento local)
        registry.addHandler(gasWebSocketHandler, "/data")
                .setAllowedOrigins("*");
    }
}