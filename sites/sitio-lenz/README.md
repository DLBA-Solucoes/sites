# Sítio Lenz (molde D, Comida e hospedagem)

Estrutura seguindo o white label da DLBA (`institutional-website-template/whitelabel.html`):
topo, cabeçalho, hero, 3 pilares, sobre com números, serviços (chalés + cardápio), faixa de
chamada, contato com formulário e mapa, rodapé com LGPD e "Site por DLBA".
Visual (v2, 02/12): madeira clarinha (só a cor) + verde escuro do logo oficial, a pedido da pessoa.
Não seguir o estilo preto/laranja dos cardápios. Logo extraído da arte de horários (assets/img/logo-*.png).

## De onde veio cada informação

- Instagram @sitio_lenz: bio, horários (post fixado de 11/09), confraternizações (post de 11/11).
- Linktree linktr.ee/sitiolenz: WhatsApp (47) 98910-8156 e os 2 links do Airbnb.
- Airbnb: descrição, comodidades, notas e fotos dos chalés (Chalé do Lago e Chalé das Palmeiras),
  check-in 15h / check-out 11h, depoimentos.
- Cardápio: as 3 imagens enviadas (chapeados, porções, drinks).

## Falta o cliente confirmar ou enviar

- [x] Endereço e mapa: Google Maps (Garibaldi, Jaraguá do Sul, CEP 89250-000)
- [ ] Horários: o Google Maps mostra sex/sáb até 22h30 e dom até 14h; o site usa a arte do Instagram (22h e 14h30). Confirmar qual vale e alinhar o Google
- [ ] Logo oficial em vetor (SVG/PDF) para nitidez máxima. O atual foi recortado da arte de horários
- [ ] Fotos do restaurante, pratos e área externa em boa resolução (as atuais vieram do Airbnb)
- [ ] E-mail de contato (se houver)
- [ ] Se quiserem formulário, Política de Privacidade ou CNPJ no rodapé: enviar os dados (foram tirados em 03/12 a pedido, para não ter link vazio)
- [ ] Café da manhã: é opcional? Valor? (story antigo citava diária com café)
- [ ] Cardápio está atualizado? (o site mostra os itens sem preço, a pedido)
- [ ] Autorização para usar os depoimentos do Airbnb (primeiro nome)

## Arquivos

Diferente dos outros clientes (Astro), este segue o white label da DLBA: página única em HTML puro.

- `public/index.html`: a página
- `public/assets/img/`: fotos otimizadas e logo
- `scripts/build.mjs`: o build só copia `public/` para `dist/` (é o que o workflow do Pages publica)

Rodar: `npm run build -w sitio-lenz` ou abrir `public/index.html` no navegador.
