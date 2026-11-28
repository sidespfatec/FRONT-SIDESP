# Ficha de inscrição da Secretaria de Esportes (V5)

Nome e nascimento pertencem a pessoas. CPF e RG usam documentos e seus tipos. O nome e o telefone do responsável vêm da pessoa vinculada por responsaveis_dependentes e de contatos. O telefone do participante também usa contatos. Rua, número e bairro usam enderecos.

A inscrição pode começar com modalidade e polo opcional. Ao alocar uma turma, atualize trm_id e limpe mdl_id e pol_id na mesma operação. As inscrições existentes continuam vinculadas à turma. As 27 alternativas do formulário representam ofertas, incluindo futsal e vôlei em dois polos. A migration não cria turmas, horários nem vagas.

A ficha médica registra altura em centímetros, peso em quilogramas, medicamentos (fim_medicamentos existente), sete respostas independentes de sim/não e a descrição complementar. A aplicação deve cifrar os valores antes de gravá-los. NULL indica dado ainda não coletado. A foto do rosto usa uma chave de arquivo privado. A aplicação deve validar o limite de 10 MB no upload.

A inscrição identifica a pessoa que respondeu, seu e-mail cifrado, sua declaração de maioridade ou responsabilidade e a versão e data de aceite do termo conjunto de atividade física e uso de imagem e voz. A versão deve identificar o texto apresentado. A preferência de receber cópia por e-mail é uma opção de entrega do Google Forms.

Esta alteração prepara o banco. A coleta dos novos campos, o upload e o registro do aceite pela API dependem da integração com a interface.
