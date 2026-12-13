import {
    BookOpen,
    Camera,
    Coins,
    CreditCard,
    Flashlight,
    Gem,
    Glasses,
    Headphones,
    IdCard,
    Key,
    Lock,
    type LucideIcon,
    Mail,
    Pen,
    Pill,
    Scissors,
    Smartphone,
    Umbrella,
    Wallet,
    Watch,
} from "lucide-react-native";

export interface IPlacesObject {
    id: string;
    name: string;
    whereQuestion: string;
    icon: LucideIcon;
}

export const PLACES_OBJECTS: IPlacesObject[] = [
    { id: "key", name: "Chave", whereQuestion: "Onde ficou a chave?", icon: Key },
    { id: "glasses", name: "Óculos", whereQuestion: "Onde ficaram os óculos?", icon: Glasses },
    { id: "phone", name: "Celular", whereQuestion: "Onde ficou o celular?", icon: Smartphone },
    { id: "wallet", name: "Carteira", whereQuestion: "Onde ficou a carteira?", icon: Wallet },
    { id: "watch", name: "Relógio", whereQuestion: "Onde ficou o relógio?", icon: Watch },
    { id: "medicine", name: "Remédio", whereQuestion: "Onde ficou o remédio?", icon: Pill },
    { id: "umbrella", name: "Guarda-chuva", whereQuestion: "Onde ficou o guarda-chuva?", icon: Umbrella },
    { id: "ring", name: "Anel", whereQuestion: "Onde ficou o anel?", icon: Gem },
    { id: "pen", name: "Caneta", whereQuestion: "Onde ficou a caneta?", icon: Pen },
    { id: "scissors", name: "Tesoura", whereQuestion: "Onde ficou a tesoura?", icon: Scissors },
    { id: "book", name: "Livro", whereQuestion: "Onde ficou o livro?", icon: BookOpen },
    { id: "coins", name: "Moedas", whereQuestion: "Onde ficaram as moedas?", icon: Coins },
    { id: "camera", name: "Câmera", whereQuestion: "Onde ficou a câmera?", icon: Camera },
    { id: "headphones", name: "Fone", whereQuestion: "Onde ficou o fone?", icon: Headphones },
    { id: "flashlight", name: "Lanterna", whereQuestion: "Onde ficou a lanterna?", icon: Flashlight },
    { id: "padlock", name: "Cadeado", whereQuestion: "Onde ficou o cadeado?", icon: Lock },
    { id: "letter", name: "Carta", whereQuestion: "Onde ficou a carta?", icon: Mail },
    { id: "id-card", name: "Documento", whereQuestion: "Onde ficou o documento?", icon: IdCard },
    { id: "card", name: "Cartão", whereQuestion: "Onde ficou o cartão?", icon: CreditCard },
];
