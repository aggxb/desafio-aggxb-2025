class AbrigoAnimais {
  constructor() {
    this.animais = [
      {
        nome: 'Rex',
        tipo: 'cão',
        brinquedosFavoritos: ['RATO', 'BOLA'],
        possiveisPais: [],
      },
      {
        nome: 'Mimi',
        tipo: 'gato',
        brinquedosFavoritos: ['BOLA', 'LASER'],
        possiveisPais: [],
      },
      {
        nome: 'Fofo',
        tipo: 'gato',
        brinquedosFavoritos: ['BOLA', 'RATO', 'LASER'],
        possiveisPais: [],
      },
      {
        nome: 'Zero',
        tipo: 'gato',
        brinquedosFavoritos: ['RATO', 'BOLA'],
        possiveisPais: [],
      },
      {
        nome: 'Bola',
        tipo: 'cão',
        brinquedosFavoritos: ['CAIXA', 'NOVELO'],
        possiveisPais: [],
      },
      {
        nome: 'Bebe',
        tipo: 'cão',
        brinquedosFavoritos: ['LASER', 'RATO', 'BOLA'],
        possiveisPais: [],
      },
      {
        nome: 'Loco',
        tipo: 'jabuti',
        brinquedosFavoritos: ['SKATE', 'RATO'],
        possiveisPais: [],
      },
    ];
    this.brinquedos = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];
    this.animaisPessoa1 = new Set();
    this.animaisPessoa2 = new Set();
    this.brinquedosAnimaisAdotados = new Set();
    this.brinquedosGatoPessoa1 = new Set();
    this.brinquedosGatoPessoa2 = new Set();
    this.lista = [];
    this.erro = null;
  }

  // valida inexistência e duplicidade de animais
  validaAnimais(animais) {
    const animaisExistentes = new Set();

    for (const animal of animais) {
      const animalExiste = this.animais.find(
        (animalAbrigo) => animalAbrigo.nome == animal,
      );

      if (!animalExiste) {
        this.erro = 'Animal inválido';
        return;
      } else if (animaisExistentes.has(animal)) {
        this.erro = 'Animal inválido';
        return;
      } else {
        animaisExistentes.add(animal);
      }
    }
  }

  // valida inexistência e duplicidade de brinquedos
  validaBrinquedos(brinquedosPessoa) {
    const brinquedosExistentes = new Set();

    for (const brinquedo of brinquedosPessoa) {
      const brinquedoExiste = this.brinquedos.find(
        (brinquedoAbrigo) => brinquedoAbrigo == brinquedo,
      );

      if (!brinquedoExiste) {
        this.erro = 'Brinquedo inválido';
        return;
      } else if (brinquedosExistentes.has(brinquedo)) {
        this.erro = 'Brinquedo inválido';
        return;
      } else {
        brinquedosExistentes.add(brinquedo);
      }
    }
  }

  // verifica se o animal da execução é compatível com alguma das pessoas
  // possui verificação especial para Loco
  validaCompatibilidade(animal, pessoa, brinquedosPessoa) {
    if (!animal) {
      return;
    } else if (animal.nome == 'Loco') {
      const possuiBrinquedos = animal.brinquedosFavoritos.every((brinquedo) =>
        brinquedosPessoa.includes(brinquedo),
      );
      if (
        ((pessoa == 'pessoa 1' && this.animaisPessoa1.size > 0) ||
          (pessoa == 'pessoa 2' && this.animaisPessoa2.size > 0)) &&
        possuiBrinquedos
      ) {
        animal.possiveisPais.push(pessoa);
      }
    }

    let indiceBrinquedosPessoa = 0;

    for (const brinquedo of brinquedosPessoa) {
      if (brinquedo == animal.brinquedosFavoritos[indiceBrinquedosPessoa]) {
        indiceBrinquedosPessoa++;
      }
    }

    if (indiceBrinquedosPessoa == animal.brinquedosFavoritos.length) {
      animal.possiveisPais.push(pessoa);
    }
  }

  // após a validação de compatibilidade, decide o dono de acordo com as regras pré-definidas
  decideDono(animal) {
    if (!animal) {
      return;
    }

    let donoEscolhido;
    let paiNaoCompativel = false;
    let gatoPossuiBrinquedos = false;
    if (!animal.possiveisPais.length || animal.possiveisPais.length > 1)
      paiNaoCompativel = true;

    for (const brinquedo of animal.brinquedosFavoritos) {
      if (
        this.brinquedosGatoPessoa1.has(brinquedo) ||
        this.brinquedosGatoPessoa2.has(brinquedo)
      )
        gatoPossuiBrinquedos = true;
    }

    if (paiNaoCompativel || gatoPossuiBrinquedos) {
      donoEscolhido = 'abrigo';
    } else if (
      (animal.possiveisPais[0] == 'pessoa 1' && this.animaisPessoa1.size < 3) ||
      (animal.possiveisPais[0] == 'pessoa 2' && this.animaisPessoa2.size < 3)
    ) {
      if (animal.possiveisPais[0] == 'pessoa 1') {
        this.animaisPessoa1.add(animal);
      } else {
        this.animaisPessoa2.add(animal);
      }
      donoEscolhido = animal.possiveisPais[0];

      for (const brinquedo of animal.brinquedosFavoritos) {
        this.brinquedosAnimaisAdotados.add(brinquedo);
      }
    }

    this.lista.push(`${animal.nome} - ${donoEscolhido}`);

    if (animal.tipo == 'gato' && donoEscolhido != 'abrigo') {
      for (const brinquedo of animal.brinquedosFavoritos) {
        if (donoEscolhido == 'pessoa 1') {
          this.brinquedosGatoPessoa1.add(brinquedo);
        } else {
          this.brinquedosGatoPessoa2.add(brinquedo);
        }
      }
    }

    this.lista.sort((animal1, animal2) => animal1.localeCompare(animal2, 'pt'));
  }

  // recebe os brinquedos de ambas as pessoas e os animais a serem considerados
  // responsável por executar todas as funções de validação
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    brinquedosPessoa1 = brinquedosPessoa1.split(',');
    brinquedosPessoa2 = brinquedosPessoa2.split(',');
    ordemAnimais = ordemAnimais.split(',');

    const loco = ordemAnimais.find((animal) => animal == 'Loco');

    if (loco) {
      ordemAnimais = ordemAnimais.filter((animal) => animal !== 'Loco');
      ordemAnimais.push('Loco');
    }

    this.validaAnimais(ordemAnimais);
    this.validaBrinquedos(brinquedosPessoa1);
    this.validaBrinquedos(brinquedosPessoa2);

    const animaisObjeto = ordemAnimais.map((animal) =>
      this.animais.find((animalPresente) => animalPresente.nome == animal)
    );

    for (const animal of animaisObjeto) {
      this.validaCompatibilidade(animal, 'pessoa 1', brinquedosPessoa1); 
      this.validaCompatibilidade(animal, 'pessoa 2', brinquedosPessoa2);
      this.decideDono(animal);
    }

    const resultado = {
      lista: this.lista.length < 1 || this.erro ? false : this.lista,
      erro: this.erro,
    };

    return resultado;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
