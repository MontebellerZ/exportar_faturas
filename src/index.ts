import "dotenv/config";
import createExpress from "./config/createExpress";
import controllers from "./controllers";
import { setupScalar } from "./config/scalar";

const app = createExpress();

app.use(controllers);

setupScalar(app);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.info(`\nServidor rodando na porta ${PORT}`);
  console.info(`📚 Documentação disponível em: http://localhost:${PORT}/docs`);
  console.info(`📖 OpenAPI Spec em: http://localhost:${PORT}/openapi.json`);
});
