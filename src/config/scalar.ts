import { apiReference } from "@scalar/express-api-reference";
import { Express } from "express";
import { OpenAPIRegistry } from "@asteasolutions/zod-to-openapi";
import { OpenApiGeneratorV3 } from "@asteasolutions/zod-to-openapi";

// Cria um registro para as definições OpenAPI
const registry = new OpenAPIRegistry();

// Definições da API
const document = {
  openapi: '3.0.0',
  info: {
    title: "Desenrole API",
    version: "1.0.0",
    description: "API para gerenciamento de faturas e despesas",
  },
  servers: [{ url: "http://localhost:3000" }],
  paths: {},
  components: {
    schemas: {},
  },
};

export function setupScalar(app: Express) {
  // Endpoint para servir a especificação OpenAPI
  app.get("/openapi.json", (_req, res) => {
    res.json(document);
  });

  // Configura o Scalar UI
  app.use(
    "/docs",
    apiReference({
      url: "/openapi.json",
      theme: "deepSpace"
    })
  );
}
