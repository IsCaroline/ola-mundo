import "./listagem.css"

function listagem() {

    const listaAves = [
        {
            nome: "Arara Azul",
            cor: "Azul e amarelo",
            especie: "Anodorhynchus hyacinthinus",
            habitat: "Florestas tropicais",
            alimentacao: "Frutas e sementes"
        },
        {
            nome: "Tucano",
            cor: "Preto com bico laranja",
            especie: "Ramphastos toco",
            habitat: "Matas e florestas",
            alimentacao: "Frutas e pequenos insetos"
        },
        {
            nome: "Beija-flor",
            cor: "Verde iridescente",
            especie: "Trochilidae",
            habitat: "Jardins e florestas",
            alimentacao: "Néctar de flores"
        },
        {
            nome: "Coruja",
            cor: "Marrom",
            especie: "Tyto alba",
            habitat: "Campos e áreas rurais",
            alimentacao: "Pequenos roedores"
        },
        {
            nome: "Flamingo",
            cor: "Rosa",
            especie: "Phoenicopterus roseus",
            habitat: "Lagoas e áreas alagadas",
            alimentacao: "Algas e pequenos crustáceos"
        },
        {
            nome: "Águia",
            cor: "Marrom escuro",
            especie: "Aquila chrysaetos",
            habitat: "Montanhas e campos abertos",
            alimentacao: "Pequenos mamíferos"
        },
        {
            nome: "Pardal",
            cor: "Marrom e cinza",
            especie: "Passer domesticus",
            habitat: "Áreas urbanas",
            alimentacao: "Grãos e insetos"
        },
        {
            nome: "Pinguim",
            cor: "Preto e branco",
            especie: "Aptenodytes forsteri",
            habitat: "Regiões polares",
            alimentacao: "Peixes e krill"
        },
        {
            nome: "Garça",
            cor: "Branca",
            especie: "Ardea alba",
            habitat: "Rios e lagos",
            alimentacao: "Peixes"
        },
        {
            nome: "Canário",
            cor: "Amarelo",
            especie: "Serinus canaria",
            habitat: "Campos e áreas abertas",
            alimentacao: "Sementes"
        },
        {
            nome: "Papagaio",
            cor: "Verde",
            especie: "Amazona aestiva",
            habitat: "Florestas tropicais",
            alimentacao: "Frutas e sementes"
        },
        {
            nome: "Sabiá-laranjeira",
            cor: "Marrom e laranja",
            especie: "Turdus rufiventris",
            habitat: "Matas e jardins",
            alimentacao: "Frutas e insetos"
        },
        {
            nome: "João-de-barro",
            cor: "Marrom avermelhado",
            especie: "Furnarius rufus",
            habitat: "Campos e áreas abertas",
            alimentacao: "Insetos"
        },
        {
            nome: "Andorinha",
            cor: "Azul escuro e branco",
            especie: "Hirundo rustica",
            habitat: "Áreas urbanas e rurais",
            alimentacao: "Insetos"
        },
        {
            nome: "Albatroz",
            cor: "Branco e preto",
            especie: "Diomedea exulans",
            habitat: "Oceanos",
            alimentacao: "Peixes e lulas"
        },
        {
            nome: "Pelicano",
            cor: "Branco e cinza",
            especie: "Pelecanus onocrotalus",
            habitat: "Áreas costeiras",
            alimentacao: "Peixes"
        },
        {
            nome: "Marreco",
            cor: "Marrom",
            especie: "Anas platyrhynchos",
            habitat: "Lagos e rios",
            alimentacao: "Plantas aquáticas e insetos"
        },
        {
            nome: "Gavião",
            cor: "Cinza e branco",
            especie: "Buteo brachyurus",
            habitat: "Florestas e campos",
            alimentacao: "Pequenos animais"
        },
        {
            nome: "Cacatua",
            cor: "Branca",
            especie: "Cacatua galerita",
            habitat: "Florestas e savanas",
            alimentacao: "Sementes e frutas"
        },
        {
            nome: "Pica-pau",
            cor: "Preto, branco e vermelho",
            especie: "Dryocopus lineatus",
            habitat: "Florestas",
            alimentacao: "Insetos"
        },
        {
            nome: "Ema",
            cor: "Cinza",
            especie: "Rhea americana",
            habitat: "Campos e cerrados",
            alimentacao: "Plantas e insetos"
        },
        {
            nome: "Avestruz",
            cor: "Preto e branco",
            especie: "Struthio camelus",
            habitat: "Savanas",
            alimentacao: "Plantas e sementes"
        },
        {
            nome: "Cardeal",
            cor: "Vermelho",
            especie: "Paroaria coronata",
            habitat: "Matas e jardins",
            alimentacao: "Sementes"
        },
        {
            nome: "Rolinha",
            cor: "Marrom claro",
            especie: "Columbina talpacoti",
            habitat: "Áreas urbanas e rurais",
            alimentacao: "Sementes"
        },
        {
            nome: "Gaivota",
            cor: "Branco e cinza",
            especie: "Larus dominicanus",
            habitat: "Praias e áreas costeiras",
            alimentacao: "Peixes e restos alimentares"
        },
        {
            nome: "Falcão-peregrino",
            cor: "Cinza azulado",
            especie: "Falco peregrinus",
            habitat: "Montanhas e cidades",
            alimentacao: "Outras aves"
        },
        {
            nome: "Urubu",
            cor: "Preto",
            especie: "Coragyps atratus",
            habitat: "Áreas abertas",
            alimentacao: "Carniça"
        },
        {
            nome: "Mutum",
            cor: "Preto",
            especie: "Crax fasciolata",
            habitat: "Florestas",
            alimentacao: "Frutas e sementes"
        },
        {
            nome: "Periquito",
            cor: "Verde",
            especie: "Brotogeris chiriri",
            habitat: "Matas e áreas urbanas",
            alimentacao: "Frutas e sementes"
        },
        {
            nome: "Sanhaço",
            cor: "Azul acinzentado",
            especie: "Thraupis sayaca",
            habitat: "Jardins e matas",
            alimentacao: "Frutas e insetos"
        },
        {
            nome: "Curió",
            cor: "Preto e marrom",
            especie: "Sporophila angolensis",
            habitat: "Campos e brejos",
            alimentacao: "Sementes"
        },
        {
            nome: "Tangará",
            cor: "Colorido",
            especie: "Chiroxiphia caudata",
            habitat: "Mata Atlântica",
            alimentacao: "Frutas"
        },
        {
            nome: "Aracuã",
            cor: "Marrom",
            especie: "Ortalis guttata",
            habitat: "Florestas",
            alimentacao: "Frutas e folhas"
        },
        {
            nome: "Irerê",
            cor: "Marrom e branco",
            especie: "Dendrocygna viduata",
            habitat: "Lagoas e pântanos",
            alimentacao: "Plantas aquáticas"
        },
        {
            nome: "Bigodinho",
            cor: "Preto e branco",
            especie: "Sporophila lineola",
            habitat: "Campos",
            alimentacao: "Sementes"
        },
        {
            nome: "Surucuá",
            cor: "Verde e vermelho",
            especie: "Trogon surrucura",
            habitat: "Florestas",
            alimentacao: "Insetos e frutas"
        },
        {
            nome: "Tesourinha",
            cor: "Preto",
            especie: "Tyrannus savana",
            habitat: "Campos e áreas abertas",
            alimentacao: "Insetos"
        },
        {
            nome: "Colhereiro",
            cor: "Rosa",
            especie: "Platalea ajaja",
            habitat: "Áreas alagadas",
            alimentacao: "Peixes e crustáceos"
        },
        {
            nome: "Galo-da-serra",
            cor: "Laranja vibrante",
            especie: "Rupicola rupicola",
            habitat: "Regiões montanhosas",
            alimentacao: "Frutas"
        },
        {
            nome: "Uirapuru",
            cor: "Marrom",
            especie: "Cyphorhinus arada",
            habitat: "Florestas amazônicas",
            alimentacao: "Insetos"
        }
    ];

    return (
        <div>

            <h1> Listagem de aves bonitas </h1>
            <hr />

            {
                listaAves.map(
                    ave => <p> {ave.nome} da cor {ave.cor}, espécie {ave.especie}, vive em {ave.habitat} e se alimenta de {ave.alimentacao} </p>
                )
            }

        </div>
    );
}

export default listagem;