const WA_ANTONIO = "50237645139";
const IVA = 0.12;
const VALIDA = "21 de diciembre de 2026";
const FECHA_PROPUESTA = "7 de diciembre de 2026";

const PRECIOS = [
  {
    id: "reserva", n: "Reserva en línea", tipo: "Página + reservas", ini: 1800, mes: 450,
    para: "Para que el cliente aparte su silla sin escribir.",
    x: [
      "Página de lujo con la carta, el equipo y la ubicación",
      "<b>Reserva en 3 pasos</b>, sin cuenta ni contraseña",
      "<b>«Mi cuenta»</b>: confirmar, mover o cancelar su cita",
      "Confirmación y recordatorio por WhatsApp",
      "<b>Promo de apertura</b> aplicada sola en el primer corte",
      "Panel: agenda del día, clientes y servicios"
    ]
  },
  {
    id: "pro", n: "Barbería Pro", tipo: "Página + sistema", ini: 3900, mes: 650, rec: true,
    para: "Para un equipo de varios barberos que quiere la agenda llena.",
    x: [
      "<b>Todo lo de Reserva en línea</b>",
      "<b>Cada barbero con su agenda</b> y su comisión del mes",
      "<b>«Espacios de hoy» en vivo</b> y la historia de Instagram armada sola",
      "<b>Tarjeta de sellos web</b>, en la cuenta del cliente: diez visitas, una cortesía",
      "<b>La botica</b>: Reuzel y productos para apartar",
      "Lista de espera y aviso cuando se libera un espacio",
      "Reseñas de clientes y caja del día"
    ]
  },
  {
    id: "completo", n: "Prestige completo", tipo: "Sistema completo", ini: 6500, mes: 950,
    para: "Para los clientes de siempre: membresía, campañas y reportes.",
    x: [
      "<b>Todo lo de Barbería Pro</b>",
      "<b>El Círculo Prestige</b>: membresía mensual con visitas incluidas",
      "Cobro de membresías y aviso antes de vencer",
      "Cumpleaños y clientes por perderse, con el mensaje listo",
      "Códigos de referido: el amigo trae amigo",
      "Reportes de ingresos, gastos y por barbero",
      "Usuarios con permisos: dueño, recepción y barberos"
    ]
  }
];

const COMPRA_UNICA = { ini: 18000, mes: 400, d: "El sistema Prestige completo queda de la barbería. La mensualidad es solo soporte; el servidor (US$25 al mes) lo paga la barbería directo." };

const EXTRAS = [
  { id: "wallet", n: "Conectar su tarjeta Wallet actual", d: "Los sellos se suman solos en la tarjeta que ya usan cuando el barbero marca el corte como listo. Antes revisamos que su app de Wallet lo permita; si no, no se cobra.", ini: 800 },
  { id: "gt", n: "Dominio .com.gt", d: "Además del .com incluido en la mensualidad.", ini: 380, anual: true },
  { id: "capa", n: "Capacitación extra", d: "Otra sesión de 2 horas con el equipo.", ini: 350 }
];

const MES_INCLUYE = ["Servidor y base de datos", "Dominio .com y certificado https", "Respaldo diario", "Soporte por WhatsApp y ajustes pequeños"];

const PASOS = [
  ["Su material", "Una reunión en la barbería. Nos pasan fotos, precios, horarios y el nombre de cada barbero."],
  ["Diseño", "Con su logo y sus colores. Lo revisan en su celular antes de seguir."],
  ["Construcción", "Armamos cada pantalla del plan y cargamos su carta, su equipo y sus clientes."],
  ["Publicación", "Lo subimos a su dominio, ponemos el enlace en Instagram y capacitamos al equipo."],
  ["Acompañamiento", "Un mes de ajustes sin costo. Después, soporte en la mensualidad."]
];

const FAQ = [
  ["¿El cliente tiene que descargar una aplicación?", "No. Toca el enlace de Instagram o de WhatsApp, escoge servicio, barbero y hora, y listo. Si quiere, la guarda en la pantalla de inicio como una app."],
  ["¿Y la tarjeta que ya tenemos en Wallet?", "La pueden seguir usando. La tarjeta de sellos del sistema es web y vive en la cuenta del cliente. Si su app de Wallet permite conectarse, la integramos y los sellos llegan solos a su tarjeta actual."],
  ["¿Y si alguien reserva y no llega?", "Le llega un recordatorio y puede confirmar o mover su cita desde «Mi cuenta». Si cancela, el espacio se libera solo y se avisa a la lista de espera. El panel marca a quien no llegó."],
  ["¿Podemos seguir agendando por WhatsApp?", "Sí. El barbero agrega la cita en el panel en segundos y esa hora se bloquea en la página. Nunca hay dos clientes en la misma silla."],
  ["¿Cada barbero ve solo lo suyo?", "Cada barbero tiene su agenda y su color. El dueño ve todo, con los cortes y la comisión de cada uno en el mes."],
  ["¿Podemos cambiar precios, horarios y promociones?", "Sí, desde el panel y cuando quieran. Lo que cambian se ve al momento en la página."],
  ["¿De quién son los datos?", "De la barbería: sus clientes, su dominio y su historial. Si un día se van, se los entregamos completos."],
  ["¿Qué incluye la mensualidad?", "El servidor, el dominio .com, el certificado https, el respaldo diario y el soporte por WhatsApp. Sin comisión por cita ni por venta."],
  ["¿Podemos empezar con un plan y subir después?", "Sí. Lo que pagaron de arranque se abona al plan nuevo y no se rehace nada."],
  ["¿Cuánto tarda?", "De dos a tres semanas desde que tenemos fotos, precios y horarios."],
  ["¿Cómo se paga?", "La mitad del arranque al aprobar y la otra mitad al publicar. La mensualidad empieza el mes en que se publica."]
];

const Q = n => "Q " + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
