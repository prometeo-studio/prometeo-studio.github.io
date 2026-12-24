// Las guías en español. `id` une cada una con la suya en inglés. Un párrafo es un texto; una lista, un array; una tabla, `head` y `rows`.
export default {
  base: 'guias',
  title: 'Guías para jugar con mods',
  description: 'Guías claras para instalar mods en Minecraft: Java Edition sin riesgos: qué loader elegir, qué Java necesitas y cómo saber si un mod es seguro.',
  h1: 'Guías para jugar con mods',
  lead: 'Lo que conviene saber antes de instalar nada, explicado sin rodeos. Sirven aunque uses otro launcher.',
  read: 'Leer la guía',
  updated: 'Actualizada el 24 de diciembre de 2026',
  more: 'Más guías',
  sources: 'Fuentes',
  cta: { title: 'Prometeo hace esto por ti', text: 'Elige el Java, instala lo que cada mod necesita y encierra el juego en un sandbox. La primera versión aún no está publicada.', button: 'Conoce Prometeo Launcher' },
  items: [
    {
      id: 'install-mods',
      slug: 'instalar-mods-minecraft-java',
      title: 'Cómo instalar mods en Minecraft Java paso a paso',
      description: 'Cómo instalar mods en Minecraft: Java Edition: elegir la versión, el loader (Fabric, Forge, NeoForge o Quilt), los mods y comprobar que el juego arranca.',
      lead: 'Hacen falta tres cosas que encajen entre sí: la versión del juego, el loader y los mods. Si una no cuadra, el juego no arranca.',
      sections: [
        { title: '1. Elige primero los mods', body: ['Mira en la página de cada mod qué versión del juego y qué loader pide. Quédate con la combinación que tengan todos los que quieres. Decidir antes la versión suele acabar en mods que no existen para ella.'] },
        { title: '2. Instala el loader de esa versión', body: ['El loader es el programa que carga los mods. Los cuatro habituales son Fabric, Quilt, Forge y NeoForge, y un mod solo funciona con los que indica su autor.', 'Con un launcher que gestione versiones no tienes que hacerlo a mano: eliges la versión y el loader, y él descarga el resto.'] },
        { title: '3. Usa una instalación aparte', body: ['Cada grupo de mods merece su propia carpeta, con sus mundos y sus ajustes. Así probar algo nuevo no estropea la partida que ya funciona. Haz una copia de tus mundos antes de cambiar mods.'] },
        { title: '4. Descarga los mods de su sitio oficial', body: ['Usa la página que enlaza el autor, normalmente Modrinth o CurseForge. Evita las webs que recopilan mods de otros: es la vía más común para colar un archivo cambiado.', 'Instala también lo que cada mod necesita. Muchos mods de Fabric, por ejemplo, piden Fabric API.'] },
        { title: '5. Arranca y prueba', body: ['Si el juego se cierra al arrancar, casi siempre es por una de estas causas:', ['Falta un mod que otro necesita.', 'Un mod es para otra versión del juego o para otro loader.', 'Dos mods chocan entre sí.', 'La versión de Java no es la que pide el juego.'], 'Si no ves cuál es, quita la mitad de los mods y vuelve a probar. Repite con la mitad que falla hasta dar con el culpable.'] },
      ],
      faq: [
        ['¿Se pueden usar mods con una cuenta normal?', 'Sí. Los mods funcionan en Minecraft: Java Edition con una cuenta que tenga el juego. No hace falta ninguna cuenta especial.'],
        ['¿Funcionan estos mods en Bedrock?', 'No. Los mods de Java Edition no sirven en Bedrock, que usa complementos propios.'],
      ],
    },
    {
      id: 'safe-mods',
      slug: 'mods-de-minecraft-seguros',
      sources: [['Check Point Research: la campaña Stargazers', 'https://research.checkpoint.com/2025/minecraft-mod-malware-stargazers/'], ['La investigación de Fractureiser', 'https://github.com/trigram-mrp/fractureiser']],
      title: '¿Los mods de Minecraft tienen virus? Cómo saberlo',
      description: 'Los mods de Minecraft: Java Edition son programas y algunos han llevado malware. Casos reales, señales de alarma y qué hacer si has instalado uno.',
      lead: 'La mayoría de los mods son seguros, pero un mod es un programa: puede leer tus archivos y conectarse a internet. Ha habido casos reales.',
      sections: [
        { title: 'Ha pasado de verdad', body: [['Fractureiser (junio de 2023): cuentas comprometidas subieron mods y plugins infectados a CurseForge y a Bukkit. El malware se copiaba a otros mods del equipo.', 'Stargazers (2025): repositorios falsos de GitHub ofrecían trucos y mods de Skyblock que robaban sesiones y contraseñas. Lo documentó Check Point Research.'], 'El primer caso llegó desde sitios conocidos. Descargar de una web oficial reduce mucho el riesgo, pero no lo elimina.'] },
        { title: 'Señales de alarma', body: [['Te pide desactivar el antivirus.', 'Se reparte por Discord, por un acortador de enlaces o en un vídeo, sin página propia.', 'Promete trucos, monedas o funciones de pago gratis.', 'Es un .exe, o un .zip con programas dentro. Un mod es un archivo .jar.', 'La cuenta que lo publica es nueva y no tiene nada más.']] },
        { title: 'Cómo reducir el riesgo', body: [['Descarga desde la página que enlaza el autor.', 'Compara la huella del archivo (SHA-512 en Modrinth) con la publicada.', 'Actualiza los mods: algunos fallos graves se corrigen en versiones nuevas.', 'Usa un launcher que aísle el juego del resto de tu equipo.', 'Descarga también el launcher solo desde su página oficial.']] },
        { title: 'Si crees que has instalado uno', body: [['Cierra el juego y desconecta el equipo de internet.', 'Pasa un antivirus actualizado.', 'Desde otro dispositivo, cambia la contraseña de Microsoft y cierra todas las sesiones. Haz lo mismo con Discord, el correo y lo que tuvieras abierto en el navegador.', 'Avisa al sitio de donde lo descargaste.']] },
      ],
      faq: [
        ['¿Basta con el antivirus?', 'No siempre. El descargador de la campaña Stargazers pasó sin ser detectado, según Check Point. El antivirus ayuda, pero no sustituye a descargar de sitios fiables.'],
        ['¿Un sandbox lo evita todo?', 'No. Aleja el juego de tus archivos, pero un mod sigue viendo lo que ve el juego. Es una capa más, no una garantía.'],
      ],
    },
    {
      id: 'loaders',
      slug: 'fabric-forge-neoforge-quilt-diferencias',
      title: 'Fabric, Forge, NeoForge o Quilt: cuál elegir',
      description: 'Diferencias entre Fabric, Forge, NeoForge y Quilt, los loaders de mods de Minecraft: Java Edition, y cómo elegir el que necesitas.',
      lead: 'El loader lo deciden los mods que quieres usar, no al revés. Esta es la diferencia entre los cuatro.',
      sections: [
        { title: 'De un vistazo', head: ['Loader', 'Qué es', 'Elígelo si'], rows: [['Fabric', 'Ligero y rápido en llegar a versiones nuevas del juego.', 'Quieres mods de rendimiento o jugar en la última versión.'], ['Forge', 'El más veterano, con un catálogo enorme para versiones antiguas.', 'Tus mods son para versiones como la 1.12.2, la 1.16.5 o la 1.20.1.'], ['NeoForge', 'Nació de Forge en 2023 y lo siguen muchos de sus mods.', 'Quieres mods grandes de contenido en versiones recientes.'], ['Quilt', 'Nació de Fabric y carga la mayoría de sus mods.', 'Un mod o un modpack lo pide.']] },
        { title: '¿Se pueden mezclar?', body: ['No. Cada instalación usa un solo loader. Un mod de Forge no carga en Fabric, y al revés tampoco. Quilt es la excepción: abre muchos mods de Fabric.', 'Algunos mods publican un archivo para cada loader. Descarga el que corresponde al tuyo.'] },
        { title: 'Cómo decidir en un minuto', body: [['Haz la lista de los mods que no quieres perderte.', 'Mira qué loader y qué versión del juego tienen en común.', 'Si dudas entre dos, elige el que tenga los mods más actualizados.', 'Para jugar a las dos cosas, crea dos instalaciones separadas.']] },
      ],
      faq: [
        ['¿NeoForge sustituye a Forge?', 'Son proyectos distintos y los dos siguen existiendo. En versiones recientes muchos mods grandes eligen NeoForge; en las antiguas manda Forge.'],
        ['¿Cuál va más rápido?', 'Depende más de los mods que del loader. Los mods de rendimiento, como Sodium, son los que marcan la diferencia.'],
      ],
    },
    {
      id: 'java-version',
      slug: 'que-java-necesita-minecraft',
      title: 'Qué Java necesita cada versión de Minecraft',
      description: 'Tabla con la versión de Java que pide cada versión de Minecraft: Java Edition: Java 8, 16, 17, 21 o 25, y qué hacer con el error UnsupportedClassVersionError.',
      lead: 'Cada versión del juego pide un Java concreto. Con uno más antiguo no arranca, y con uno más nuevo pueden fallar los mods.',
      sections: [
        { title: 'La tabla', head: ['Versión del juego', 'Java'], rows: [['26.1 y posteriores', 'Java 25'], ['De la 1.20.5 a la 1.21.11', 'Java 21'], ['De la 1.18 a la 1.20.4', 'Java 17'], ['1.17 y 1.17.1', 'Java 16'], ['1.16.5 y anteriores', 'Java 8']], body: ['Datos de los archivos de versión que publica Mojang, consultados el 24 de diciembre de 2026.'] },
        { title: 'Los errores típicos', body: [['«UnsupportedClassVersionError» o «class file version»: tu Java es demasiado antiguo para el juego o para un mod.', 'El juego antiguo con Forge se cierra al arrancar: suele ser por usar un Java más nuevo que Java 8.', '«Could not reserve enough space»: Java de 32 bits, o has pedido más memoria de la que hay.']] },
        { title: '¿Tengo que instalarlo yo?', body: ['Normalmente no. El launcher oficial y muchos otros descargan el Java adecuado. Si lo instalas a mano, usa un proveedor conocido, como Eclipse Temurin (Adoptium), y la versión de 64 bits.', 'Puedes tener varias versiones de Java a la vez. Lo importante es que cada instalación del juego use la suya.'] },
      ],
      faq: [
        ['¿Un Java más nuevo da más FPS?', 'A veces un poco, pero puede romper mods. Usa el que pide tu versión.'],
        ['¿Java es lo mismo que Java Edition?', 'No. Java es el programa que ejecuta el juego; Java Edition es la edición del juego para ordenador que lo usa.'],
      ],
    },
  ],
};
