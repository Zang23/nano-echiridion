
package br.edu.echiridion;

import tools.jackson.databind.JsonNode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.concurrent.atomic.AtomicReference;

@RestController
@RequestMapping("/dashboard")
public class DashboardController {

    // Armazenamento temporário da configuração
    private final AtomicReference<JsonNode> dashboard =
            new AtomicReference<>();

    // Salvar configuração
    @PostMapping("/salvar")
    public ResponseEntity<String> salvar(
            @RequestBody JsonNode dados) {

        dashboard.set(dados);

        System.out.println("Dashboard recebido:");
        System.out.println(dados.toPrettyString());

        return ResponseEntity.ok("Dashboard salvo!");
    }

    // Carregar configuração
    @GetMapping("/carregar")
    public ResponseEntity<JsonNode> carregar() {

        JsonNode dados = dashboard.get();

        if (dados == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(dados);
    }
}
