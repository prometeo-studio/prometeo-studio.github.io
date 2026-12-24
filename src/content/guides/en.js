// The guides in English. `id` joins each one with its Spanish one. A paragraph is a text; a list, an array; a table, `head` and `rows`.
export default {
  base: 'guides',
  title: 'Guides for playing with mods',
  description: 'Clear guides to add mods to Minecraft: Java Edition without the risk: which loader to pick, which Java you need and how to tell whether a mod is safe.',
  h1: 'Guides for playing with mods',
  lead: 'What to know before you install anything, in plain words. They help whichever launcher you use.',
  read: 'Read the guide',
  updated: 'Updated on 24 December 2026',
  more: 'More guides',
  sources: 'Sources',
  cta: { title: 'Prometeo does this for you', text: 'It picks the Java, installs what each mod needs and keeps the game in a sandbox. The first release is not published yet.', button: 'Meet Prometeo Launcher' },
  items: [
    {
      id: 'install-mods',
      slug: 'install-minecraft-java-mods',
      title: 'How to install mods in Minecraft Java, step by step',
      description: 'How to install mods in Minecraft: Java Edition: choose the version, the loader (Fabric, Forge, NeoForge or Quilt) and the mods, and check that the game starts.',
      lead: 'Three things must fit together: the game version, the loader and the mods. If one does not match, the game will not start.',
      sections: [
        { title: '1. Choose the mods first', body: ['Look at each mod’s page for the game version and loader it needs. Keep the combination that all the mods you want share. Picking the version first often ends with mods that do not exist for it.'] },
        { title: '2. Install the loader for that version', body: ['The loader is the program that loads mods. The four common ones are Fabric, Quilt, Forge and NeoForge, and a mod only works with those its author names.', 'With a launcher that manages versions you do not do this by hand: you pick the version and the loader, and it downloads the rest.'] },
        { title: '3. Use a separate installation', body: ['Each set of mods deserves its own folder, with its worlds and settings. Trying something new then leaves the game that works alone. Back up your worlds before you change mods.'] },
        { title: '4. Get the mods from their official page', body: ['Use the page the author links to, usually Modrinth or CurseForge. Avoid sites that repost other people’s mods: that is the most common way to slip in a changed file.', 'Install what each mod requires too. Many Fabric mods, for example, need Fabric API.'] },
        { title: '5. Start and test', body: ['If the game closes on start, it is almost always one of these:', ['A mod that another one needs is missing.', 'A mod is for another game version or another loader.', 'Two mods clash.', 'The Java version is not the one the game asks for.'], 'If you cannot see which, take out half of the mods and try again. Repeat with the half that fails until you find the culprit.'] },
      ],
      faq: [
        ['Can I use mods with a normal account?', 'Yes. Mods work in Minecraft: Java Edition with an account that owns the game. No special account is needed.'],
        ['Do these mods work on Bedrock?', 'No. Java Edition mods do not work on Bedrock, which has its own add-ons.'],
      ],
    },
    {
      id: 'safe-mods',
      slug: 'are-minecraft-mods-safe',
      sources: [['Check Point Research: the Stargazers campaign', 'https://research.checkpoint.com/2025/minecraft-mod-malware-stargazers/'], ['The Fractureiser investigation', 'https://github.com/trigram-mrp/fractureiser']],
      title: 'Are Minecraft mods safe? How to tell',
      description: 'Mods for Minecraft: Java Edition are programs, and some have carried malware. Real cases, warning signs and what to do if you installed one.',
      lead: 'Most mods are safe, but a mod is a program: it can read your files and connect to the internet. There have been real cases.',
      sections: [
        { title: 'It has happened', body: [['Fractureiser (June 2023): compromised accounts uploaded infected mods and plugins to CurseForge and Bukkit. The malware copied itself into other mods on the computer.', 'Stargazers (2025): fake GitHub repositories offered Skyblock cheats and mods that stole sessions and passwords. Check Point Research documented it.'], 'The first case came from well-known sites. Downloading from an official page lowers the risk a lot, but does not remove it.'] },
        { title: 'Warning signs', body: [['It asks you to turn off your antivirus.', 'It is shared on Discord, through a link shortener or in a video, with no page of its own.', 'It promises cheats, coins or paid features for free.', 'It is an .exe, or a .zip with programs inside. A mod is a .jar file.', 'The account that publishes it is new and has nothing else.']] },
        { title: 'How to lower the risk', body: [['Download from the page the author links to.', 'Compare the file’s hash (SHA-512 on Modrinth) with the published one.', 'Keep mods up to date: some serious flaws are fixed in newer versions.', 'Use a launcher that isolates the game from the rest of your computer.', 'Download the launcher itself only from its official page.']] },
        { title: 'If you think you installed one', body: [['Close the game and take the computer off the internet.', 'Run an up-to-date antivirus.', 'From another device, change your Microsoft password and sign out of all sessions. Do the same with Discord, your email and whatever was open in the browser.', 'Tell the site you downloaded it from.']] },
      ],
      faq: [
        ['Is an antivirus enough?', 'Not always. The downloader of the Stargazers campaign went undetected, according to Check Point. An antivirus helps, but it does not replace downloading from places you can trust.'],
        ['Does a sandbox prevent everything?', 'No. It keeps the game away from your files, but a mod still sees what the game sees. It is one more layer, not a guarantee.'],
      ],
    },
    {
      id: 'loaders',
      slug: 'fabric-vs-forge-neoforge-quilt',
      title: 'Fabric, Forge, NeoForge or Quilt: which to choose',
      description: 'The differences between Fabric, Forge, NeoForge and Quilt, the mod loaders of Minecraft: Java Edition, and how to choose the one you need.',
      lead: 'The mods you want decide the loader, not the other way round. This is how the four differ.',
      sections: [
        { title: 'At a glance', head: ['Loader', 'What it is', 'Choose it if'], rows: [['Fabric', 'Light, and quick to reach new versions of the game.', 'You want performance mods or the latest version.'], ['Forge', 'The oldest, with a huge catalogue for older versions.', 'Your mods are for versions such as 1.12.2, 1.16.5 or 1.20.1.'], ['NeoForge', 'It split from Forge in 2023, and many of its mods followed.', 'You want large content mods on recent versions.'], ['Quilt', 'It split from Fabric and loads most of its mods.', 'A mod or a modpack asks for it.']] },
        { title: 'Can you mix them?', body: ['No. Each installation uses one loader. A Forge mod does not load on Fabric, nor the other way round. Quilt is the exception: it opens many Fabric mods.', 'Some mods publish a file for each loader. Download the one for yours.'] },
        { title: 'How to decide in a minute', body: [['List the mods you do not want to miss.', 'See which loader and game version they share.', 'If two are left, take the one whose mods are more up to date.', 'To play both ways, make two separate installations.']] },
      ],
      faq: [
        ['Does NeoForge replace Forge?', 'They are separate projects and both still exist. On recent versions many large mods choose NeoForge; on older ones Forge rules.'],
        ['Which one is faster?', 'It depends more on the mods than on the loader. Performance mods such as Sodium are what make the difference.'],
      ],
    },
    {
      id: 'java-version',
      slug: 'which-java-for-minecraft',
      title: 'Which Java each Minecraft version needs',
      description: 'A table of the Java version each version of Minecraft: Java Edition asks for: Java 8, 16, 17, 21 or 25, and what to do about UnsupportedClassVersionError.',
      lead: 'Each version of the game asks for a particular Java. With an older one it does not start, and with a newer one mods can fail.',
      sections: [
        { title: 'The table', head: ['Game version', 'Java'], rows: [['26.1 and later', 'Java 25'], ['1.20.5 to 1.21.11', 'Java 21'], ['1.18 to 1.20.4', 'Java 17'], ['1.17 and 1.17.1', 'Java 16'], ['1.16.5 and earlier', 'Java 8']], body: ['From the version files Mojang publishes, read on 24 December 2026.'] },
        { title: 'The usual errors', body: [['“UnsupportedClassVersionError” or “class file version”: your Java is too old for the game or for a mod.', 'An old game with Forge closes on start: usually because of a Java newer than Java 8.', '“Could not reserve enough space”: a 32-bit Java, or more memory asked for than there is.']] },
        { title: 'Do I have to install it?', body: ['Usually not. The official launcher and many others download the right Java. If you install it by hand, use a known vendor, such as Eclipse Temurin (Adoptium), and the 64-bit version.', 'You can have several versions of Java at once. What matters is that each installation of the game uses its own.'] },
      ],
      faq: [
        ['Does a newer Java give more FPS?', 'Sometimes a little, but it can break mods. Use the one your version asks for.'],
        ['Is Java the same as Java Edition?', 'No. Java is the program that runs the game; Java Edition is the computer edition of the game that uses it.'],
      ],
    },
  ],
};
