'use client'

function equipamentos() {

    const listaEquipamentos = [
        {
            item: "Chave de fenda",
            preco: 8.5,
            utilidade: "Serve para por em fendas"
        }, 
        {
            item: "Serrote",
            preco: 29.9,
            utilidade: "Serra coisas que terminam com 'ote'"
            
        },
        {
            item: "Martelo",
            preco: 15.25,
            utilidade: "Martela o martelão"
        }
    ]

    return ( 

        <div>
            <h1>Listagem de equipamentos</h1>
            <hr/>
            <ul>
                <li>
                    <strong>Item: </strong>{listaEquipamentos[0].item} R$ <strong>{listaEquipamentos[0].preco}</strong>({listaEquipamentos[0].utilidade})
                </li>
                <li>
                    <strong>Item: </strong>{listaEquipamentos[1].item} R$ <strong>{listaEquipamentos[1].preco}</strong> ({listaEquipamentos[1].utilidade})
                </li>
                <li>
                    <strong>Item: </strong>{listaEquipamentos[2].item} R$ <strong>{listaEquipamentos[2].preco}</strong> ({listaEquipamentos[2].utilidade})       
                </li>
            </ul>
        </div>
    
     );
}

export default equipamentos;