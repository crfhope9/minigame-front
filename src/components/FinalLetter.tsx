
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
              Se você está lendo essa carta, significa que conseguiu
              completar todas as fases da nossa aventura. Passou por
              cada desafio, encontrou cada surpresa, conquistou todos
              os tokens e chegou até aqui. E, sinceramente, eu espero
              que tenha se divertido bastante durante todo esse
              caminho, porque preparei cada pedacinho disso pensando
              em você.
            </p>

            <p>
              Talvez você tenha percebido que essa não é uma aventura
              qualquer. Cada jogo, cada personagem, cada detalhe e
              cada pequena surpresa foram colocados aqui com muito
              carinho. Eu queria fazer algo diferente, algo que não
              fosse simplesmente entregar um presente, mas criar uma
              experiência que você pudesse aproveitar, descobrir e
              guardar como uma lembrança nossa.
            </p>

            <p>
              E agora que chegamos ao final, eu queria aproveitar esse
              espacinho para falar algumas coisas que talvez eu não
              consiga expressar tão bem no dia a dia. Às vezes, por
              mais que a gente queira demonstrar tudo o que sente,
              parece que as palavras nunca são suficientes. Mesmo
              assim, eu vou tentar, porque você merece saber o quanto
              é especial para mim.
            </p>

            <p>
              Desde que você entrou na minha vida, muita coisa ganhou
              um significado diferente. Os momentos simples passaram
              a ter um valor enorme: nossas conversas, nossas
              brincadeiras, nossas risadas, nossas pequenas
              implicâncias, os momentos em que ficamos juntinhos e
              até aquelas situações bobas que talvez ninguém mais
              entendesse. São justamente essas coisas que fazem a
              nossa história ser tão nossa.
            </p>

            <p>
              Eu gosto de pensar em todas as lembranças que já
              construímos. Em tudo aquilo que vivemos, nas coisas que
              aprendemos um com o outro e em cada momento que ainda
              vamos ter pela frente. Não quero que a nossa história
              seja feita apenas de grandes acontecimentos. Quero
              também todos os dias comuns, as conversas sem assunto,
              os passeios simples, as risadas inesperadas e os
              pequenos momentos que acabam se tornando inesquecíveis.
            </p>

            <p>
              Quero que você saiba que admiro muitas coisas em você.
              Seu jeitinho, sua personalidade, suas manias, suas
              qualidades e até aquelas coisinhas que você talvez nem
              perceba que faz. Gosto de conhecer cada detalhe seu,
              descobrir coisas novas sobre você e continuar tendo
              motivos para me apaixonar ainda mais pela pessoa que
              você é.
            </p>

            <p>
              Obrigado por fazer parte da minha vida, por dividir
              tantos momentos comigo e por construir essa história ao
              meu lado. Obrigado pelas conversas, pelo carinho, pela
              paciência, pelas risadas e por todas as lembranças que
              já tenho para guardar. Eu sei que nenhum relacionamento
              é feito de dias perfeitos, mas acredito que o mais
              bonito é poder continuar escolhendo cuidar um do outro,
              aprender juntos e fazer dar certo.
            </p>

            <p>
              Se em algum momento eu não conseguir demonstrar tudo
              isso da maneira que você merece, espero que esta carta
              sirva como um lembrete: você é muito importante para
              mim. Eu quero continuar criando memórias com você,
              comemorando suas conquistas, apoiando seus sonhos,
              compartilhando minhas alegrias e estando presente nos
              momentos em que você precisar.
            </p>

            <p>
              E olha só: foram tantas fases para chegar até aqui,
              tantos desafios e tantos tokens, mas existe uma coisa
              que nenhum jogo conseguiria representar completamente:
              tudo o que eu sinto por você. Não existe pontuação,
              prêmio ou fase secreta que consiga medir o carinho que
              tenho pela nossa história.
            </p>

            <p>
              Eu espero que, quando você lembrar desta aventura,
              lembre também que por trás de cada detalhe existe
              alguém que quis preparar algo especial para você.
              Alguém que pensou em como deixar seu dia mais feliz e
              que queria ver você chegando até esta última surpresa.
            </p>

            <p>
              Que a gente ainda tenha muitos meses, muitos anos,
              muitas histórias, muitos planos e incontáveis motivos
              para sorrir. Que nunca faltem carinho, respeito,
              companheirismo, sinceridade e vontade de continuar
              construindo algo bonito juntos.
            </p>

            <p>
              Eu escolheria viver novamente muitos dos nossos
              momentos, inclusive aqueles mais simples, porque são
              eles que formam a nossa história. E, se depender de
              mim, ainda teremos muitas páginas para escrever.
            </p>

            <p>
              Por isso, não considere esta carta como o fim da nossa
              aventura. Ela é só o encerramento de um joguinho que
              preparei para você. A nossa história continua fora da
              tela, nos nossos dias, nas nossas conversas e em tudo
              aquilo que ainda vamos viver.
            </p>

            <p className="pt-2 font-bold text-pink-600">
              Eu te amo muito, Ninha. Obrigado por ser você e por
              fazer parte da minha história. Que esse seja apenas
              mais um de tantos momentos especiais que ainda vamos
              colecionar.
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
