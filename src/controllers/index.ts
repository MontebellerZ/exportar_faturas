import { Router } from "express";
import { readdirSync } from "fs";
import { join } from "path";

const controllers = Router();

const files = readdirSync(__dirname).filter((f) => f.endsWith(".controller.ts"));

files.forEach((file) => {
  try {
    const name = file.replace(".ts", "");
    const route = "/" + name.replace(".controller", "");
    const path = join(__dirname, name);

    const controller: { default: Router } = require(path);

    if (typeof controller?.default !== "function") {
      console.warn(`⚠️ Arquivo ${file} não exporta um router válido`);
      return;
    }

    controllers.use(route, controller.default);

    console.log(`✅ Controller carregado: ${file}`);
  } catch (err) {
    console.error(`❌ Erro ao carregar controller ${file}:`, err);
  }
});

export default controllers;
