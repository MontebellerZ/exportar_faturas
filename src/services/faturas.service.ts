import Export from "../export/Export";
import { FaturaData } from "../types/FaturaData";
import { GetFaturasFilter } from "../types/GetFaturasFilter";
import createDeepGroup from "../utils/createDeepGroup";
import getDateGroup from "../utils/getFaturaGroup";

class FaturasService {
  static BuscarFaturas(filtros: GetFaturasFilter) {
    let faturas: FaturaData[] = Export.lerFaturas();

    if (filtros.startDate) {
      filtros.startDate.setHours(0, 0, 0); // início do dia para que a comparação aceite todo o dia do filtro
      faturas = faturas.filter((f) => f.date >= filtros.startDate);
    }

    if (filtros.endDate) {
      filtros.endDate.setHours(24, 0, 0); // início do próximo dia para que a comparação aceite todo o dia do filtro
      faturas = faturas.filter((f) => f.date < filtros.endDate);
    }

    if (filtros.titleSearch) {
      const lowTitle = filtros.titleSearch.toLowerCase();
      faturas = faturas.filter((f) => f.title.toLowerCase().includes(lowTitle));
    }

    if (filtros.dateGroup) {
      faturas = createDeepGroup(faturas, (f) => getDateGroup(f.date, filtros.dateGroup));
    }

    if (filtros.groupByTitle) {
      faturas = createDeepGroup(faturas, (f) => f.title);
    }

    return faturas;
  }
}

export default FaturasService;
