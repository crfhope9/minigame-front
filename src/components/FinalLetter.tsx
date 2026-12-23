
import { motion } from "framer-motion";
import { Heart, Sparkles, Star, Mail, Flower2 } from "lucide-react";

interface FinalLetterProps {
  onClose: () => void;
}

const characters = [
  {
    name: "Hello Kitty",
    image: "/images/hello-kitty.png",
    left: "3%",
    top: "5%",
    size: 66,
    duration: 5,
    delay: 0,
  },
  {
    name: "My Melody",
    image: "/images/mymelody.png",
    left: "78%",
    top: "3%",
    size: 72,
    duration: 6,
    delay: 0.5,
  },
  {
    name: "Kuromi",
    image: "/images/kuromi.png",
    left: "2%",
    top: "35%",
    size: 64,
    duration: 5.5,
    delay: 1,
  },
  {
    name: "Cinnamoroll",
    image: "/images/cinnamoroll.png",
    left: "82%",
    top: "29%",
    size: 72,
    duration: 6.5,
    delay: 0.3,
  },
  {
    name: "Pompompurin",
    image: "/images/pompom.png",
    left: "4%",
    top: "68%",
    size: 70,
    duration: 5.8,
    delay: 1.2,
  },
  {
    name: "Badtz-Maru",
    image: "/images/badtz.png",
    left: "80%",
    top: "62%",
    size: 66,
    duration: 5.2,
    delay: 0.8,
  },
  {
    name: "Keroppi",
    image: "/images/keroppi.png",
    left: "24%",
    top: "88%",
    size: 58,
    duration: 6.2,
    delay: 0.4,
  },
  {
    name: "Chococat",
    image: "/images/chococat.png",
    left: "67%",
    top: "89%",
    size: 62,
    duration: 5.7,
    delay: 1.5,
  },
];

export function FinalLetter({ onClose }: FinalLetterProps) {
  return (
    <div className="relative isolate min-h-[650px] overflow-hidden rounded-[1.7rem] bg-gradient-to-br from-[#fff0f7] via-[#fff8fc] to-[#f1eaff] px-4 py-8 sm:px-8 sm:py-10">

      {/* PERSONAGENS FLUTUANDO NO FUNDO */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        {characters.map((character) => (
          <motion.img
            key={character.name}
            src={character.image}
            alt=""
            draggable={false}
            className="absolute select-none object-contain opacity-[0.22] sm:opacity-[0.28]"
            style={{
              left: character.left,
              top: character.top,
              width: character.size,
              height: character.size,
            }}
            animate={{
              y: [-12, 12, -12],
              x: [-7, 7, -7],
              rotate: [-8, 8, -8],
              scale: [0.95, 1.05, 0.95],
            }}
            transition={{
              duration: character.duration,
              delay: character.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* DECORAÇÕES */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <motion.div
          className="absolute left-[18%] top-[20%] text-pink-300/60"
          animate={{ y: [-8, 8, -8], rotate: [0, 20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Heart size={22} fill="currentColor" />
        </motion.div>

        <motion.div
          className="absolute right-[18%] top-[45%] text-purple-300/70"
          animate={{ y: [8, -8, 8], rotate: [0, -20, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          <Star size={20} fill="currentColor" />
        </motion.div>

        <motion.div
          className="absolute bottom-[16%] right-[25%] text-pink-300/70"
          animate={{ rotate: [0, 25, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 4.5, repeat: Infinity }}
        >
          <Sparkles size={25} />
        </motion.div>
      </div>

      {/* CONTEÚDO DA CARTA */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto max-w-2xl"
      >
        {/* CABEÇALHO */}
        <div className="mb-7 text-center">
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-pink-200 to-purple-200 shadow-lg shadow-pink-200/60"
          >
            <Mail size={38} className="text-pink-600" />
          </motion.div>

          <p className="mb-2 text-xs font-black uppercase tracking-[0.3em] text-pink-400">
            Uma lembrança feita com amor
          </p>

          <h2 className="text-3xl font-black leading-tight text-[#c64e88] sm:text-4xl">
            Para a minha Ninha
          </h2>

          <p className="mt-3 text-sm font-semibold text-purple-400">
            Uma cartinha depois de uma aventura inteira...
          </p>
        </div>

        {/* PAPEL DA CARTA */}
        <div className="relative rounded-[1.8rem] border-2 border-white/90 bg-white/85 p-5 shadow-xl shadow-pink-200/40 backdrop-blur-sm sm:p-8">

          <div className="pointer-events-none absolute left-4 top-4 text-pink-200">
            <Flower2 size={22} />
          </div>

          <div className="pointer-events-none absolute right-4 top-4 text-purple-200">
            <Sparkles size={22} />
          </div>

          <div className="mb-6 border-b border-dashed border-pink-200 pb-5 pt-5 text-center">
            <p className="text-sm font-bold text-pink-400">
              Meu amor,
            </p>
          </div>

          {/* TEXTO PRINCIPAL: EDITE ESTA PARTE COMO QUISER */}
          <div className="space-y-5 text-[14px] leading-[1.95] text-[#895b76] sm:text-[15px]">

            <p>
              Oieee meu amorzinho, se vcc tá lendo a cartinha, quer dizer que você conseguiu completar todas as fases. Espero que vcc tenha se divertido amor, veio essa ideia na minha cabeça em fazer uma coisa diferente pra vc. Talvez tenha ficado simples, mais pelo menos foi bem divertido fazer.
            </p>

            <p>
              Esse é o meu presentinho pra vcc por a gente tá completando 2.10 amorzinho, euu tô tão felizinho mdss, você não tem ideia do quão feliz eu tô por a gente tá comemorando mais um mês, bem juntinhos, se amando muito, criando boas memórias e vivendo momentos incríveis ao lado do outro. Saiba que tudo isso significa muito pra mimmm, de verdade mesmo, cada momento que eu gasto me dedicando a você, vale a pena cada segundo.
            </p>

            <p>
              Eu fico tão feliz por a gente sempre ter um ao outro amorzinho, ter você na minha vida melhora qualquer momento de dor, tristeza, dúvidas, incertezas, porque mesmo passando por um momento ruim, eu sei que no final sempre dará tudo certo pq você tá lá comigo, e nunca contra mim e apontando o que tá dando errado, mais sim me dizendo como fazer dar certo. E eu sou muito grato a você por ser essa pessoa incrível pra mim, na qual eu possa contar sempre, ter ao meu lado para rir, chorar, desabafar, ficar bravo com futebol, irritado com coisas bestas e vc dando risada de mim. Saiba que por mais que as vezes esse sentimentos ruins tomem conta de mim as vezes, nunca serão maiores que o amor e a felicidade que eu sinto por estar com vcc.
            </p>

            <p>
              Logo logo já estaremos completando 3 aninhos juntos amor, tá passando muito rápido, a gnt tá crescendo junto, tem noção do quão legal é isso?? Estamos virando homem e mulher juntos, criando maturidade para começar a viver a vida real. Em um mundo onde todo mundo da nossa idade só pensa em bebida, festa, trair, coisas fúteis, a gente está planejando nosso futuro juntinhos, conquistando coisas incríveis e ficando feliz com o simples. Eu espero muito que muitas coisas boas aconteçam com a gente ainda, para que possamos dar orgulho para a gente mesmo, e olhar para trás e perceber que tudo valeu a pena.
            </p>

            <p>
              Nesses quase 3 anos, eu aprendi tanta coisa com vcc amor, percebi que a vida é feita de fases, algumas muito mais difíceis que as outras, algumas parecendo quase impossíveis de passar, porém, são apenas fases, a gente agora temos mais noção de como lidar com isso, e saiba que mesmo que as vezes parece que não tem saída, a gente sempre vai conseguir passar por isso, pois temos um ao outro, e nunca soltaremos nossas mãos independente do que acontece, essa é a minha promessa pra vcc amor, eu nunca vou desistir já gente por nada nesse mundo, seja o que for, eu estarei sempre com você.
            </p>

            <p className="pt-2 font-bold text-pink-600">
              Eu tô muitoo feliz de verdade amor, você não tem ideiaa, tava tão ansioso pra te entregar isso, sei que demorei um pouquinho mais agora você tá lendo seu presentinho amor, eu espero muito que você tenha gostado amor, talvez o textinho tenha ficado não tão grande, mais saiba que eu escrevi de coração, espero que tenha gostado da sua mini aventura para ler a cartinha amor, eu ainda vou fzr muito mais coisinhas assim pra você, quero que saiba que euuu te amooo infinitamente e que ter feito esse presentinho pra vcc foi muito bommm, pois em todo momento que eu fazia, eu ficava ansioso pra que voce visse, então acho que é isso amorzinho, feliz 2.10 pra gente minha gatinha, EUUU TEEEE AMOOOO MUITOOOOO MUITOOOOO MUITOOOOO MIANH PRINCESINHA, PARABENS PRA GNTT, EUU TEEE AMOOO MAIS QUE TUDO NESSA VIDA MEU AMOR, CHEGA LOGO 3 ANINHOS😭😭🙌💜
            </p>
          </div>

          {/* ASSINATURA */}
          <div className="mt-8 border-t border-dashed border-pink-200 pt-6 text-right">
            <p className="text-sm italic text-purple-400">
              Com todo o carinho do mundo,
            </p>

            <p className="mt-2 text-2xl font-black text-pink-600">
              Seu amor. 💗
            </p>

            <p className="mt-2 text-xs font-bold tracking-wider text-pink-300">
              2 ANOS E 10 MESES DE HISTÓRIA
            </p>
          </div>
        </div>

        {/* FINAL */}
        <div className="mt-7 text-center">
          <div className="mb-4 flex justify-center gap-3 text-2xl">
            <span>🌸</span>
            <span>💗</span>
            <span>🎀</span>
            <span>✨</span>
            <span>🌷</span>
          </div>

          <p className="mb-5 text-sm font-semibold leading-relaxed text-pink-500">
            Fim desta aventura... mas nunca da nossa história.
          </p>

          <button
            type="button"
            onClick={onClose}
            className="min-h-12 w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-400 px-6 py-3 font-extrabold text-white shadow-lg shadow-pink-200 transition hover:-translate-y-1 hover:shadow-xl active:scale-95"
          >
            Guardar essa cartinha no coração 💌
          </button>
        </div>
      </motion.div>
    </div>
  );
}
