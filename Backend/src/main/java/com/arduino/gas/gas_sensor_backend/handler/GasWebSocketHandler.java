package com.arduino.gas.gas_sensor_backend.handler;

import org.springframework.stereotype.Component;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import java.io.IOException;
import java.util.Set;
import java.util.concurrent.CopyOnWriteArraySet;

// Handler WebSocket para gerenciar conexões e enviar dados de gás em tempo real
@Component
public class GasWebSocketHandler extends TextWebSocketHandler {

    // Conjunto thread-safe para armazenar sessões WebSocket
    private final Set<WebSocketSession> sessions = new CopyOnWriteArraySet<>();

    // Método chamado quando uma nova conexão WebSocket é estabelecida
    @Override
    public void afterConnectionEstablished(WebSocketSession session) {
        sessions.add(session);
        System.out.println("Frontend conectado! ID: " + session.getId());
    }

    // Método para enviar mensagem JSON para todos os clientes conectados
    public void broadcast(String jsonMessage) {
        for (WebSocketSession session : sessions) {
            if (session.isOpen()) {
                try {
                    session.sendMessage(new TextMessage(jsonMessage));
                } catch (IOException e) {
                    e.printStackTrace();
                }
            }
        }
    }
}