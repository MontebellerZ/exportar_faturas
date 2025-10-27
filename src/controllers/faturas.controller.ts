import { Router } from "express";
import { FaturaData } from "../types/FaturaData";
import { GetFaturasFilter } from "../types/GetFaturasFilter";
import FaturasService from "../services/faturas.service";

const faturasController = Router();

faturasController.post("/", (req, res) => {
  const filtros: GetFaturasFilter = req.body;

  let faturas: FaturaData[] = FaturasService.BuscarFaturas(filtros);

  res.send(faturas);
});

export default faturasController;
