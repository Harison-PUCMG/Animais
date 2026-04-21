// Lista de animais com imagens de repositórios públicos (Wikimedia Commons).
// Usamos o endpoint Special:FilePath, que aceita apenas o nome do arquivo e
// redireciona para a URL real da imagem (com parâmetro ?width= para miniatura).
// Assim não dependemos de adivinhar o prefixo MD5 em upload.wikimedia.org.
// Cada item inclui também o link da página de origem (fonteUrl) para atribuição.
// "aliases" são variações aceitas da resposta (sem acentos, plural, etc.).

function wmImage(filename, width) {
  const w = width || 640;
  return (
    "https://commons.wikimedia.org/wiki/Special:FilePath/" +
    encodeURIComponent(filename) +
    "?width=" +
    w
  );
}

function wmPage(filename) {
  return (
    "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(filename)
  );
}

window.ANIMALS = [
  // --- grupo inicial (créditos específicos conhecidos) ---
  {
    nome: "cachorro",
    aliases: ["cachorro", "cao", "cão", "dog", "caozinho", "cachorrinho"],
    arquivo: "Labrador_on_Quantock_(2175262184).jpg",
    fonte: "Wikimedia Commons — Elf (CC BY-SA 3.0)",
  },
  {
    nome: "gato",
    aliases: ["gato", "cat", "gatinho", "felino"],
    arquivo: "Cat_November_2010-1a.jpg",
    fonte: "Wikimedia Commons — Alvesgaspar (CC BY-SA 3.0)",
  },
  {
    nome: "cavalo",
    aliases: ["cavalo", "horse", "equino"],
    arquivo: "Nokota_Horses_cropped.jpg",
    fonte: "Wikimedia Commons — François Marchal (CC BY 2.0)",
  },
  {
    nome: "vaca",
    aliases: ["vaca", "cow", "boi", "bovino"],
    arquivo: "Cow_female_black_white.jpg",
    fonte: "Wikimedia Commons — Keith Weller/USDA (domínio público)",
  },
  {
    nome: "leao",
    aliases: ["leao", "leão", "lion"],
    arquivo: "Lion_waiting_in_Namibia.jpg",
    fonte: "Wikimedia Commons — Kevin Pluck (CC BY 2.0)",
  },
  {
    nome: "elefante",
    aliases: ["elefante", "elephant"],
    arquivo: "African_Bush_Elephant.jpg",
    fonte: "Wikimedia Commons — Muhammad Mahdi Karim (GFDL 1.2)",
  },
  {
    nome: "girafa",
    aliases: ["girafa", "giraffe"],
    arquivo: "Giraffe_Mikumi_National_Park.jpg",
    fonte: "Wikimedia Commons — Muhammad Mahdi Karim (GFDL 1.2)",
  },
  {
    nome: "macaco",
    aliases: ["macaco", "monkey", "simio", "macaca"],
    arquivo: "Macaque_India_4.jpg",
    fonte: "Wikimedia Commons — Thomas Schoch (CC BY-SA 3.0)",
  },
  {
    nome: "tigre",
    aliases: ["tigre", "tiger"],
    arquivo: "Walking_tiger_female.jpg",
    fonte:
      "Wikimedia Commons — Hollingsworth John and Karen/USFWS (domínio público)",
  },
  {
    nome: "urso",
    aliases: ["urso", "bear"],
    arquivo: "Medved_mzoo.jpg",
    fonte: "Wikimedia Commons — Malene Thyssen (CC BY-SA 3.0)",
  },
  {
    nome: "zebra",
    aliases: ["zebra"],
    arquivo: "Plains_Zebra_Equus_quagga.jpg",
    fonte: "Wikimedia Commons — Muhammad Mahdi Karim (GFDL 1.2)",
  },
  {
    nome: "coelho",
    aliases: ["coelho", "rabbit", "coelhinho"],
    arquivo: "Oryctolagus_cuniculus_Rcdo.jpg",
    fonte: "Wikimedia Commons — J. J. Harrison (CC BY-SA 3.0)",
  },
  {
    nome: "galinha",
    aliases: ["galinha", "chicken", "ave", "frango"],
    arquivo: "Cute_chicken.jpg",
    fonte: "Wikimedia Commons — Andrei Niemimäki (CC BY-SA 2.0)",
  },
  {
    nome: "porco",
    aliases: ["porco", "pig", "suino"],
    arquivo: "Sow_with_piglet.jpg",
    fonte: "Wikimedia Commons — Scott Bauer/USDA (domínio público)",
  },
  {
    nome: "pato",
    aliases: ["pato", "duck"],
    arquivo: "Bucephala-albeola-010.jpg",
    fonte: "Wikimedia Commons — Alan D. Wilson (CC BY-SA 3.0)",
  },

  // --- grupo expandido (crédito genérico; ver página do arquivo) ---
  {
    nome: "sapo",
    aliases: ["sapo", "frog", "perereca", "rã", "ra"],
    arquivo: "Bufo_bufo_02.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "cobra",
    aliases: ["cobra", "snake", "serpente"],
    arquivo: "Naja_naja.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "peixe",
    aliases: ["peixe", "fish"],
    arquivo: "Cyprinus_carpio_GLERL_1.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "tartaruga",
    aliases: ["tartaruga", "turtle", "cagado", "cágado", "jabuti"],
    arquivo: "Florida_Box_Turtle_Digon3_re-edited.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "pinguim",
    aliases: ["pinguim", "penguin"],
    arquivo: "Manchot_01.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "panda",
    aliases: ["panda"],
    arquivo: "Grosser_Panda.JPG",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "canguru",
    aliases: ["canguru", "kangaroo"],
    arquivo: "Kangaroo_and_joey03.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "lobo",
    aliases: ["lobo", "wolf"],
    arquivo: "Canis_lupus_laying.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "raposa",
    aliases: ["raposa", "fox"],
    arquivo: "Vulpes_vulpes_laying_in_snow.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "esquilo",
    aliases: ["esquilo", "squirrel"],
    arquivo: "Sciurus-vulgaris_hernandeangelis_stockholm_2008-06-04.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "hipopotamo",
    aliases: ["hipopotamo", "hipopótamo", "hippopotamus", "hipo"],
    arquivo: "Hippopotamus_amphibius.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "rinoceronte",
    aliases: ["rinoceronte", "rhinoceros", "rino"],
    arquivo: "Rhinoceros_unicornis.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "camelo",
    aliases: ["camelo", "camel", "dromedario", "dromedário"],
    arquivo: "Camelus_dromedarius_on_Sinai.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "lhama",
    aliases: ["lhama", "llama", "lama"],
    arquivo: "Llama_lying_down.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "burro",
    aliases: ["burro", "donkey", "jumento", "jegue", "asno"],
    arquivo: "Donkey_in_Clovelly,_North_Devon,_England.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "ovelha",
    aliases: ["ovelha", "sheep", "carneiro"],
    arquivo: "Flock_of_sheep.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "cabra",
    aliases: ["cabra", "goat", "bode"],
    arquivo: "Hausziege_04.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "pombo",
    aliases: ["pombo", "pigeon", "pomba"],
    arquivo: "Rock_dove_-_natures_pics.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "aguia",
    aliases: ["aguia", "águia", "eagle"],
    arquivo: "Haliaeetus_leucocephalus.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "coruja",
    aliases: ["coruja", "owl"],
    arquivo: "Bubo_virginianus_06.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "papagaio",
    aliases: ["papagaio", "parrot", "arara"],
    arquivo: "Ara_ararauna_Luc_Viatour.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "abelha",
    aliases: ["abelha", "bee"],
    arquivo: "Apis_mellifera_flying.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "borboleta",
    aliases: ["borboleta", "butterfly"],
    arquivo: "Monarch_In_May.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "aranha",
    aliases: ["aranha", "spider"],
    arquivo: "Araneus_quadratus_MHNT.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "formiga",
    aliases: ["formiga", "ant"],
    arquivo: "Ant_SEM.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "caranguejo",
    aliases: ["caranguejo", "crab", "siri"],
    arquivo: "Callinectes_sapidus.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "polvo",
    aliases: ["polvo", "octopus"],
    arquivo: "Octopus2.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "golfinho",
    aliases: ["golfinho", "dolphin", "boto"],
    arquivo: "Bottlenose_Dolphin_KSC04pd0178.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "baleia",
    aliases: ["baleia", "whale"],
    arquivo: "Humpback_Whale_underwater_shot.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "tubarao",
    aliases: ["tubarao", "tubarão", "shark"],
    arquivo: "White_shark.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "jacare",
    aliases: ["jacare", "jacaré", "alligator", "crocodilo", "crocodile"],
    arquivo: "American_Alligator.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "veado",
    aliases: ["veado", "deer", "cervo"],
    arquivo: "White-tailed_deer.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "bufalo",
    aliases: ["bufalo", "búfalo", "buffalo"],
    arquivo: "African_Buffalo.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "onca",
    aliases: ["onca", "onça", "jaguar", "pantera"],
    arquivo: "Jaguar_head_shot.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
  {
    nome: "preguica",
    aliases: ["preguica", "preguiça", "sloth", "bicho preguica"],
    arquivo: "Bradypus.jpg",
    fonte: "Wikimedia Commons — ver página do arquivo",
  },
].map((a) => ({
  ...a,
  imagem: wmImage(a.arquivo, 640),
  fonteUrl: wmPage(a.arquivo),
}));
