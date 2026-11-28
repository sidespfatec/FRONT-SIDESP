-- Valores de saúde seguem o padrão de cifragem da V4 (inclusive sim/não).
ALTER TABLE fichas_medicas
  ADD COLUMN fim_altura_cm VARBINARY(256) NULL,
  ADD COLUMN fim_peso_kg VARBINARY(256) NULL,
  ADD COLUMN fim_cardiopatia_supervisao VARBINARY(256) NULL,
  ADD COLUMN fim_dor_peito_atividade VARBINARY(256) NULL,
  ADD COLUMN fim_dor_peito_ultimo_mes VARBINARY(256) NULL,
  ADD COLUMN fim_tontura_desmaio VARBINARY(256) NULL,
  ADD COLUMN fim_problema_osseo_articular VARBINARY(256) NULL,
  ADD COLUMN fim_medicacao_pressao_coracao VARBINARY(256) NULL,
  ADD COLUMN fim_outra_contraindicacao VARBINARY(256) NULL,
  ADD COLUMN fim_detalhes_questionario VARBINARY(4096) NULL;

-- Chave interna do arquivo no armazenamento privado.
ALTER TABLE pessoas ADD COLUMN pes_foto_chave VARCHAR(255) NULL;

-- A ficha pede rua, bairro e número. CEP e cidade podem ser complementados depois.
ALTER TABLE enderecos MODIFY end_cep VARCHAR(10) NULL, MODIFY end_cidade VARCHAR(30) NULL;

-- Quando a turma é conhecida, ela já identifica a modalidade e o polo.
ALTER TABLE inscricoes
  MODIFY trm_id INT NULL,
  ADD COLUMN mdl_id INT NULL,
  ADD COLUMN pol_id INT NULL,
  ADD COLUMN ins_declarante_id INT NULL,
  ADD COLUMN ins_email_declarante VARBINARY(1024) NULL,
  ADD COLUMN ins_declara_maior_ou_responsavel BOOLEAN NULL,
  ADD COLUMN ins_termo_versao VARCHAR(64) NULL,
  ADD COLUMN ins_termo_aceito_em DATETIME(6) NULL,
  ADD CONSTRAINT fk_ins_modalidade FOREIGN KEY (mdl_id) REFERENCES modalidades(mdl_id),
  ADD CONSTRAINT fk_ins_polo FOREIGN KEY (pol_id) REFERENCES polos(pol_id),
  ADD CONSTRAINT fk_ins_declarante FOREIGN KEY (ins_declarante_id) REFERENCES pessoas(pes_id),
  ADD CONSTRAINT ck_ins_oferta CHECK (
    (trm_id IS NOT NULL AND mdl_id IS NULL AND pol_id IS NULL)
    OR (trm_id IS NULL AND mdl_id IS NOT NULL)
  ),
  ADD CONSTRAINT ck_ins_termo CHECK (
    (ins_termo_versao IS NULL AND ins_termo_aceito_em IS NULL)
    OR (ins_termo_versao IS NOT NULL AND ins_termo_aceito_em IS NOT NULL AND ins_declarante_id IS NOT NULL)
  );
