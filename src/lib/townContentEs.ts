// Spanish local content for the towns with the largest Spanish-speaking communities.
// Translated from the English text in townContent.ts (same facts, no new claims). Have a native speaker
// read it before big changes. Towns not listed here have no Spanish page (they link to the English one).

import type { TownContent } from "./townContent";

export const townContentEs: Record<string, TownContent> = {
  Yonkers: {
    intro: [
      "Yonkers es donde empezamos cada día, así que es la ciudad más fácil de atender. Viva cerca de Getty Square, en Crestwood o en las colinas hacia Hastings, llegamos a su puerta sin cargo de traslado.",
      "Muchos conductores de Yonkers van al trabajo por el Saw Mill, el Cross County o el Thruway y no tienen un día libre para esperar en un taller. Hacemos el cambio de aceite mientras el auto está estacionado en su casa o en su trabajo.",
    ],
    areas: ["Getty Square", "Crestwood", "Park Hill", "Nodine Hill", "Colonial Heights", "Zona de Cross County"],
    access: [
      { title: "Colinas y entradas con pendiente", body: "Muchas calles de Yonkers tienen pendiente. Trabajamos sobre terreno plano; si su entrada es empinada, avísenos y buscaremos un lugar plano cerca." },
      { title: "Estacionamiento en la calle", body: "Si estaciona en la calle, deje libre el espacio frente al auto durante nuestro horario de visita. Necesitamos unos pies de espacio alrededor del auto para trabajar con seguridad." },
      { title: "Edificios de apartamentos", body: "Sirve un estacionamiento privado o una entrada que usted pueda usar. Consulte primero con su edificio si el estacionamiento es compartido." },
    ],
    faqs: [
      { q: "¿Yonkers es su base?", a: "Sí. Empezamos cada día en Yonkers, así que el traslado es gratis en toda la ciudad." },
      { q: "¿Pueden atender mi auto en mi trabajo en Yonkers?", a: "Sí, siempre que tenga permiso para estacionar ahí por aproximadamente una hora. Muchos clientes reservan desde el estacionamiento de una oficina o de una flotilla." },
    ],
    metaDescription: "Cambio de aceite a domicilio en Yonkers, NY, sin cargo de traslado. BMW, Mercedes, Audi, VW y Porsche. Lavado gratis.",
  },

  "White Plains": {
    intro: [
      "White Plains es la sede del condado y mezcla oficinas en el centro, torres de apartamentos y calles residenciales tranquilas. Un cambio de aceite a domicilio funciona muy bien aquí: deje el auto en el trabajo o en casa y nosotros vamos.",
      "Atendemos autos europeos desde el centro hasta los vecindarios de Gedney Farms y Highlands, y podemos atender varios autos en una sola visita en el estacionamiento de una oficina o de un edificio.",
    ],
    areas: ["Centro de White Plains", "Gedney Farms", "The Highlands", "North Broadway", "Rosedale", "Fisher Hill"],
    access: [
      { title: "Garajes de estacionamiento", body: "También sirve un garaje cubierto. Necesitamos un lugar plano con espacio para trabajar alrededor del auto. Un estacionamiento al aire libre, una entrada o un espacio en la calle también sirven." },
      { title: "Estacionamiento de oficina", body: "Reserve un horario mientras está en el trabajo. Atendemos el auto en su estacionamiento mientras usted trabaja." },
      { title: "Varios autos", body: "Dos o más autos en la misma dirección se pueden atender en una sola visita. Resérvelos juntos." },
    ],
    faqs: [
      { q: "¿Pueden hacer un cambio de aceite en un garaje de estacionamiento en White Plains?", a: "Sí. Un garaje cubierto sirve siempre que haya un lugar plano con espacio para trabajar alrededor del auto. Indíquenos dónde está estacionado el auto al reservar." },
      { q: "¿Atienden autos en oficinas del centro de White Plains?", a: "Sí. Reserve un horario durante su jornada de trabajo e indíquenos cómo conseguir la llave. Terminamos el trabajo en su estacionamiento." },
    ],
    metaDescription: "Cambio de aceite a domicilio en White Plains, NY para BMW, Mercedes, Audi, VW y Porsche. Vamos a su casa u oficina.",
  },

  "New Rochelle": {
    intro: [
      "New Rochelle va desde Wykagyl y Beechmont, en el norte, hasta la costa en Davenport Neck. Eso hace incómodo ir a un taller, así que llevamos el cambio de aceite a su entrada.",
      "Atendemos BMW, Mercedes, Audi, VW y Porsche en toda la ciudad, y también camionetas Sprinter de negocios locales.",
    ],
    areas: ["Wykagyl", "Beechmont", "Residence Park", "Rochelle Heights", "Davenport Neck", "Centro de New Rochelle"],
    access: [
      { title: "Vecindarios junto al agua", body: "Las calles cerca del agua pueden ser angostas. Avísenos si el estacionamiento es limitado y lo planificamos." },
      { title: "Condominios y cooperativas", body: "Sirve un estacionamiento privado o una entrada que pueda usar por una hora. Consulte con su edificio si el estacionamiento es compartido." },
      { title: "Ruta de la tarde", body: "New Rochelle está en nuestra ruta de la tarde, por eso es más fácil conseguir horarios por la tarde." },
    ],
    faqs: [
      { q: "¿Atienden Wykagyl y Beechmont?", a: "Sí. Todo New Rochelle está dentro de nuestra zona de servicio. Escriba su código postal al reservar para confirmar el cargo de traslado." },
      { q: "¿Atienden camionetas de pequeños negocios en New Rochelle?", a: "Sí, incluidas las Mercedes Sprinter diésel. Pregunte por una visita para varios vehículos si tiene una flotilla." },
    ],
    metaDescription: "Cambio de aceite a domicilio en New Rochelle, NY para BMW, Mercedes, Audi, VW y Porsche. En su entrada, en Wykagyl, Beechmont y más.",
  },

  "Mount Vernon": {
    intro: [
      "Mount Vernon queda justo al norte del Bronx, con calles densas, muchos edificios de apartamentos y entradas de casas en las zonas residenciales. Un servicio a domicilio le ahorra el tiempo perdido en una sala de espera.",
      "Atendemos autos europeos en toda la ciudad y camionetas Sprinter de negocios locales, y podemos atender varios vehículos en una sola visita.",
    ],
    areas: ["Chester Hill", "Fleetwood", "Centro de Mount Vernon"],
    access: [
      { title: "Estacionamiento en la calle", body: "En muchas calles el estacionamiento es limitado. Si estaciona en la calle, díganos dónde para planificar el lugar." },
      { title: "Estacionamientos de apartamentos", body: "Sirve un estacionamiento privado que usted tenga permiso de usar. Consulte con su edificio si el estacionamiento es compartido." },
      { title: "Cerca de nuestra base", body: "Mount Vernon está cerca de Yonkers, por eso el traslado es gratis." },
    ],
    faqs: [
      { q: "¿El traslado es gratis en Mount Vernon?", a: "Sí. Mount Vernon está dentro de nuestra zona principal, por eso no hay cargo de traslado." },
      { q: "¿Atienden autos estacionados en la calle?", a: "Muchas veces sí. Necesitamos un lugar legal, una superficie plana y un poco de espacio alrededor del auto. Indíquenos dónde estaciona al reservar." },
    ],
    metaDescription: "Cambio de aceite a domicilio en Mount Vernon, NY para BMW, Mercedes, Audi, VW y Porsche. Traslado gratis y lavado gratis en su puerta.",
  },

  "Sleepy Hollow": {
    intro: [
      "Sleepy Hollow es un pueblo sobre el río Hudson, con su centro a lo largo de Beekman Avenue, el vecindario de Philipse Manor y calles empinadas que suben desde el agua. Las colinas y el estacionamiento limitado son dos buenas razones para hacerse el cambio de aceite en su puerta.",
      "Atendemos BMW, Mercedes, Audi, VW y Porsche, y podemos combinar la visita con vecinos de Tarrytown en la misma ruta del mediodía.",
    ],
    areas: ["Zona de Beekman Avenue", "Philipse Manor", "Costa del Hudson"],
    access: [
      { title: "Colinas y pendientes", body: "Muchas calles tienen pendiente. Necesitamos terreno plano; cuéntenos cómo es su entrada y buscaremos un lugar plano." },
      { title: "Estacionamiento en la calle", body: "Si estaciona en la calle, díganos dónde. Necesitamos un lugar legal y algo de espacio alrededor del auto." },
      { title: "Ruta del mediodía", body: "Sleepy Hollow está en nuestra ruta del mediodía, por eso lo mejor es de media mañana a primera hora de la tarde." },
    ],
    faqs: [
      { q: "¿Sleepy Hollow tiene el mismo código postal que Tarrytown?", a: "Sí. Sleepy Hollow comparte el código postal 10591 de Tarrytown. Los dos están en nuestra zona de servicio." },
      { q: "¿Pueden reservar juntos vecinos de Sleepy Hollow y Tarrytown?", a: "Sí. Están en la misma ruta del mediodía, así que muchas veces los programamos uno tras otro." },
    ],
    metaDescription: "Cambio de aceite a domicilio en Sleepy Hollow, NY para BMW, Mercedes, Audi, VW y Porsche. Vamos a su puerta. Lavado gratis.",
  },

  Elmsford: {
    intro: [
      "Elmsford queda donde se cruzan el Thruway, la I-287 y el Saw Mill River Parkway, con muchas oficinas, bodegas y pequeños negocios. Es ideal para cambios de aceite en el lugar de trabajo y para camionetas de empresas.",
      "Atendemos autos europeos y camionetas Mercedes Sprinter diésel, y podemos atender varios vehículos en la misma dirección en una sola visita.",
    ],
    areas: ["Centro del pueblo", "Corredor de la Ruta 119", "Zona de Saw Mill River Road"],
    access: [
      { title: "Estacionamientos de negocios", body: "Sirve un estacionamiento privado que usted tenga permiso de usar. Reserve un horario mientras el equipo está trabajando." },
      { title: "Varios vehículos", body: "Dos o más vehículos en la misma dirección se pueden atender en una sola visita. Resérvelos juntos." },
      { title: "Ruta del mediodía", body: "Elmsford está en nuestra ruta del mediodía, por eso lo mejor es de media mañana a primera hora de la tarde." },
    ],
    faqs: [
      { q: "¿Atienden camionetas de empresas en Elmsford?", a: "Sí, incluidas las Mercedes Sprinter diésel. Pregunte por reservar varios vehículos en la misma dirección." },
      { q: "¿Pueden trabajar en mi oficina en Elmsford?", a: "Sí, con permiso para estacionar ahí por aproximadamente una hora. Reserve un horario durante su jornada de trabajo." },
    ],
    metaDescription: "Cambio de aceite a domicilio en Elmsford, NY para BMW, Mercedes, Audi, VW y Porsche, y camionetas Sprinter. Vamos a su estacionamiento.",
  },

  "Port Chester": {
    intro: [
      "Port Chester es un pueblo muy activo en la frontera con Connecticut, con estación de Metro-North, un centro lleno de vida y muchas casas y edificios de apartamentos. Muchos conductores de aquí no tienen un día libre entre semana, así que un cambio de aceite a domicilio ahorra tiempo.",
      "Atendemos autos europeos y camionetas Sprinter de negocios locales, y podemos combinar la visita con vecinos de Rye Brook o Rye.",
    ],
    areas: ["Centro de Port Chester", "Zona de Willett Avenue", "Costa"],
    access: [
      { title: "Estacionamientos de apartamentos", body: "Sirve un estacionamiento privado que usted tenga permiso de usar. Consulte con su edificio si el estacionamiento es compartido." },
      { title: "Estacionamiento en la calle", body: "Si estaciona en la calle, díganos dónde. Necesitamos un lugar legal y algo de espacio alrededor del auto." },
      { title: "Ruta de la tarde", body: "Port Chester está en nuestra ruta de la tarde, por eso es más fácil conseguir horarios por la tarde." },
    ],
    faqs: [
      { q: "¿Atienden camionetas de negocios en Port Chester?", a: "Sí, incluidas las Mercedes Sprinter diésel. Pregunte por reservar varios vehículos en la misma dirección." },
      { q: "¿También atienden Rye Brook desde Port Chester?", a: "Sí. Rye Brook comparte el código postal 10573 de Port Chester y está en la misma ruta de la tarde." },
    ],
    metaDescription: "Cambio de aceite a domicilio en Port Chester, NY para BMW, Mercedes, Audi, VW y Porsche, y camionetas Sprinter. En su puerta.",
  },

  Ossining: {
    intro: [
      "Ossining es un pueblo sobre el río Hudson, con su centro en una colina sobre el agua, una estación de Metro-North y una mezcla de edificios de apartamentos y casas. Las calles empinadas y el estacionamiento limitado hacen que ir a un taller sea más difícil de lo necesario.",
      "Atendemos BMW, Mercedes, Audi, VW y Porsche, y camionetas Sprinter de negocios locales, y podemos combinar la visita con vecinos de Briarcliff Manor o Croton-on-Hudson.",
    ],
    areas: ["Centro de Ossining", "Costa del Hudson", "Zona de la Ruta 9"],
    access: [
      { title: "Colinas y pendientes", body: "Muchas calles tienen pendiente. Necesitamos terreno plano; cuéntenos cómo es su entrada y buscaremos un lugar plano." },
      { title: "Estacionamientos de apartamentos", body: "Sirve un estacionamiento privado que usted tenga permiso de usar. Consulte con su edificio si el estacionamiento es compartido." },
      { title: "Ruta del mediodía", body: "Ossining está en nuestra ruta del mediodía, por eso lo mejor es de media mañana a primera hora de la tarde." },
    ],
    faqs: [
      { q: "¿Atienden camionetas de negocios en Ossining?", a: "Sí, incluidas las Mercedes Sprinter diésel. Pregunte por reservar varios vehículos en la misma dirección." },
      { q: "¿Atienden Croton-on-Hudson desde Ossining?", a: "Sí. Está en la misma ruta del mediodía." },
    ],
    metaDescription: "Cambio de aceite a domicilio en Ossining, NY para BMW, Mercedes, Audi, VW y Porsche, y camionetas Sprinter. En su puerta.",
  },
};
