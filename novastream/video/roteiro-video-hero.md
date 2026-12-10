# Roteiro — vídeo de fundo do hero (NovaStream)

Vídeo gerado por IA para o fundo da seção hero. Um loop curto, mudo, sem texto e sem marcas, para ficar atrás do título e dos botões.

## 1. Especificação técnica

| Item | Valor |
|---|---|
| Versões | 16:9 (1920×1080) para desktop e 9:16 (1080×1920) para celular |
| Duração | 12 a 16 segundos, em loop sem emenda visível |
| Áudio | Nenhum no hero (o vídeo roda mudo). Trilha separada só para um vídeo institucional, se houver |
| Formato | MP4 H.264 + WebM VP9, cada um com menos de 3 MB no loop do hero |
| Taxa | 24 fps |
| Cores | Respeitar a paleta da página: fundo `#070812`, roxo `#7c5cff`, ciano `#22d3ee`, rosa `#ff4d8d` |
| Tela | Deixar a faixa central mais escura, porque o título fica ali |

## 2. Conceito

"Sessão de cinema à noite." Uma sala escura, uma tela que acende, luz de projetor atravessando fumaça suave, e em seguida formas abstratas de luz que lembram um quadro de cinema, sem personagens reconhecíveis e sem nenhum título real.

Tom: cinematográfico, calmo, premium. Nada de correria, nada de explosões.

## 3. Cenas (versão 16 s, loop)

| Tempo | Cena | Movimento de câmera | Descrição visual |
|---|---|---|---|
| 0–4 s | **Sala escura** | Dolly lento para a frente | Poltronas de cinema em silhueta, fumaça suave subindo, luz roxa vindo do fundo |
| 4–8 s | **Projeção** | Câmera fixa, leve zoom | Um feixe de luz ciano atravessa o ar e acende uma tela em branco, que pulsa como se tivesse acabado de ligar |
| 8–12 s | **Quadros** | Movimento horizontal lento | Faixas de película (filme 35 mm) deslizam com furos de carretel, em roxo e ciano, passando pela tela |
| 12–16 s | **Retorno ao escuro** | Dolly para trás | As luzes se apagam devagar e a cena volta ao início, pronta para o loop |

O loop precisa fechar: o último quadro (escuro com fumaça) tem que casar com o primeiro. Teste o loop em um player antes de exportar.

## 4. Prompts para o gerador (em inglês)

**Prompt principal (16:9):**
> Cinematic loop of an empty dark movie theater at night. Silhouetted velvet seats, soft smoke drifting upward, a single purple light glowing from the back. A cyan projector beam cuts through the haze and lights a blank screen that pulses softly. Abstract film strips with sprocket holes slide slowly across the frame in purple and cyan. Slow dolly-in, then slow dolly-out. Dark, premium, moody, 35mm film grain, shallow depth of field. No people, no text, no logos, no recognizable characters. Seamless loop, 24 fps, 16 seconds.

**Prompt vertical (9:16):**
> Vertical cinematic loop of a dark movie theater, soft smoke, a purple light at the bottom and a cyan projector beam across the middle that lights a blank screen. Film strip frames glide upward. Slow camera push. Premium, moody, 35mm grain. No people, no text, no logos. Seamless loop, 16 seconds.

**Negative prompt (se o gerador aceitar):**
> people, faces, text, subtitles, logos, watermarks, brand names, movie posters, famous actors, TV channel logos, screen UI, fast motion, explosions, camera shake, bright white flash, cartoon style.

## 5. Cuidados de marca e conteúdo

- **Sem títulos, atores, logos de canais ou plataformas reais.** Mesmo que pareçam genéricos, o gerador pode reproduzir marcas. Revise cada quadro.
- **Não mostrar catálogo específico.** O vídeo só sugere cinema, porque o site não pode garantir quais títulos estão disponíveis. A página diz isso no rodapé da seção de catálogo.
- **Não mostrar uma tela de aplicativo real** nem interface de TV, porque isso pode ser confundido com um produto de terceiros.
- **Revisar o resultado com o cliente** antes de publicar, para confirmar que nenhum elemento gerado cria uma associação indevida.

## 6. Variações opcionais

- **Vídeo institucional de 30 s** (com trilha e voz): os mesmos cenários, mas com um corte para a tela mostrando "teste grátis de 4 horas" e o botão do WhatsApp. Para isso, o texto é adicionado depois, na edição, e não pelo gerador.
- **Cortes para redes sociais** (9:16, 6 a 8 s): a cena 2 (projeção) isolada, com a legenda "Seu próximo filme começa aqui" sobreposta depois.

## 7. Como entra na página

```html
<video class="hero-video" autoplay muted loop playsinline preload="metadata"
       poster="video/hero-poster.jpg">
  <source src="video/hero.webm" type="video/webm" />
  <source src="video/hero.mp4" type="video/mp4" />
</video>
```

- O `poster` é o primeiro quadro, e aparece enquanto o vídeo carrega.
- Respeitar `prefers-reduced-motion`: se o usuário pedir para reduzir movimento, mostrar só o poster (sem `autoplay`).
- Escurecer o vídeo com um gradiente sobre ele, para o texto ficar legível.
- No mobile, usar a versão 9:16 com `<source media="(max-width: 700px)">`.

## 8. Checklist antes de publicar

- [ ] Loop sem salto no ponto de emenda
- [ ] Nenhuma marca, rosto ou texto aparece em nenhum quadro
- [ ] Arquivo do loop abaixo de 3 MB
- [ ] Testado em desktop e celular, com e sem redução de movimento
- [ ] Contraste do título sobre o vídeo conferido
- [ ] Cliente aprovou o resultado
