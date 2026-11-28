import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';

export interface Modality {
    id: string;
    name: string;
    icon: string;
    iconBg: string;
    iconColor: string;
    classesCount: number;
    studentsCount: number;
    active: boolean;
    minAge?: number;
    maxAge?: number;
    monthlyAbsenceLimit?: number;
    hubId?: string;
    hubName?: string;
}

export interface ClassGroup {
    id: string;
    modalityId: string;
    name: string;
    teacher: string;
    hubId: string;
    hubName: string;
    location: string;
    start: string;
    end: string;
    days: number[];
    capacity: number;
    enrolled: number;
    waiting: number;
    monthlyAbsenceLimit: number;
    active: boolean;
}

export interface NewClassGroup {
    modalityId: string;
    name: string;
    teacher: string;
    hubId: string;
    location: string;
    start: string;
    end: string;
    days: number[];
    capacity: number;
    monthlyAbsenceLimit: number;
}

export interface TeacherOption {
    id: string;
    name: string;
}

export interface HubOption {
    id: string;
    name: string;
}

export interface NewModality {
    name: string;
    minAge: number;
    maxAge: number;
    monthlyAbsenceLimit: number;
    hubId: string;
    icon: string;
}

const ORIGINAL_MODALITIES: Modality[] = [
    { id: '1', name: 'Futsal Sub-15', icon: 'pi pi-circle-fill', iconBg: '#EAF1FB', iconColor: '#2563A8', classesCount: 3, studentsCount: 45, active: true, minAge: 13, maxAge: 15, monthlyAbsenceLimit: 4, hubId: '1', hubName: 'Sede (Centro)' },
    { id: '2', name: 'Natação Adulto', icon: 'pi pi-circle-fill', iconBg: '#E1F5EE', iconColor: '#0F7A4E', classesCount: 2, studentsCount: 43, active: true, minAge: 18, maxAge: 59, monthlyAbsenceLimit: 3, hubId: '2', hubName: 'Polo Pedregulho' },
    { id: '3', name: 'Vôlei', icon: 'pi pi-circle-fill', iconBg: '#FAEEDA', iconColor: '#8A5A00', classesCount: 2, studentsCount: 31, active: true, minAge: 12, maxAge: 17, monthlyAbsenceLimit: 4, hubId: '3', hubName: 'Polo Campo do Galvão' },
    { id: '4', name: 'Ginástica', icon: 'pi pi-circle-fill', iconBg: '#F1EFEC', iconColor: '#6B6558', classesCount: 2, studentsCount: 30, active: false, minAge: 6, maxAge: 12, monthlyAbsenceLimit: 4, hubId: '1', hubName: 'Sede (Centro)' },
    { id: '5', name: 'Tênis', icon: 'pi pi-circle-fill', iconBg: '#FAEEDA', iconColor: '#8A5A00', classesCount: 2, studentsCount: 31, active: true, minAge: 10, maxAge: 17, monthlyAbsenceLimit: 3, hubId: '2', hubName: 'Polo Pedregulho' },
    { id: '6', name: 'Basquete', icon: 'pi pi-circle-fill', iconBg: '#FAEEDA', iconColor: '#8A5A00', classesCount: 2, studentsCount: 31, active: false, minAge: 12, maxAge: 17, monthlyAbsenceLimit: 4, hubId: '3', hubName: 'Polo Campo do Galvão' },
    { id: '7', name: 'Xadrez', icon: 'pi pi-circle-fill', iconBg: '#FAEEDA', iconColor: '#8A5A00', classesCount: 2, studentsCount: 31, active: true, minAge: 7, maxAge: 17, monthlyAbsenceLimit: 5, hubId: '1', hubName: 'Sede (Centro)' }
];

const ORIGINAL_CLASSES: ClassGroup[] = [
    {
        id: '1', modalityId: '1', name: 'Turma A, manhã', teacher: 'Carlos Souza', hubId: '1',
        hubName: 'Sede (Centro)', location: 'Quadra 1', start: '08:00', end: '09:00', days: [0, 2],
        capacity: 20, enrolled: 20, waiting: 8, monthlyAbsenceLimit: 4, active: true
    },
    {
        id: '2', modalityId: '1', name: 'Turma B, tarde', teacher: 'Ana Martins', hubId: '1',
        hubName: 'Sede (Centro)', location: 'Quadra 2', start: '14:00', end: '15:00', days: [1, 3],
        capacity: 20, enrolled: 15, waiting: 0, monthlyAbsenceLimit: 4, active: true
    },
    {
        id: '3', modalityId: '1', name: 'Turma C, noite', teacher: 'Carlos Souza', hubId: '1',
        hubName: 'Sede (Centro)', location: 'Quadra 1', start: '19:00', end: '20:00', days: [4],
        capacity: 20, enrolled: 10, waiting: 0, monthlyAbsenceLimit: 4, active: true
    },
    {
        id: '4', modalityId: '2', name: 'Adulto manhã', teacher: 'Carla Dias', hubId: '2',
        hubName: 'Polo Pedregulho', location: 'Piscina', start: '07:00', end: '08:00', days: [0, 2, 4],
        capacity: 25, enrolled: 25, waiting: 5, monthlyAbsenceLimit: 3, active: true
    },
    {
        id: '5', modalityId: '2', name: 'Adulto noite', teacher: 'Carla Dias', hubId: '2',
        hubName: 'Polo Pedregulho', location: 'Piscina', start: '20:00', end: '21:00', days: [1, 3],
        capacity: 25, enrolled: 18, waiting: 0, monthlyAbsenceLimit: 3, active: true
    },
    {
        id: '6', modalityId: '3', name: 'Infantil tarde', teacher: 'Bruna Lima', hubId: '3',
        hubName: 'Polo Campo do Galvão', location: 'Ginásio', start: '15:00', end: '16:00', days: [1, 3],
        capacity: 18, enrolled: 16, waiting: 2, monthlyAbsenceLimit: 4, active: true
    },
    {
        id: '7', modalityId: '3', name: 'Juvenil tarde', teacher: 'Bruna Lima', hubId: '3',
        hubName: 'Polo Campo do Galvão', location: 'Ginásio', start: '16:00', end: '17:00', days: [1, 3],
        capacity: 18, enrolled: 15, waiting: 0, monthlyAbsenceLimit: 4, active: false
    }
];

@Injectable({ providedIn: 'root' })
export class ModalityDemoStore {
    private readonly platformId = inject(PLATFORM_ID);
    private readonly storageKey = 'sidesp_issue21_demo_safe_v1';
    private readonly classesKey = 'sidesp_turmas_demo_v1';

    readonly hubs: HubOption[] = [
        { id: '1', name: 'Sede (Centro)' },
        { id: '2', name: 'Polo Pedregulho' },
        { id: '3', name: 'Polo Campo do Galvão' }
    ];

    readonly teachers: TeacherOption[] = [
        { id: '1', name: 'Ana Martins' },
        { id: '2', name: 'Carlos Souza' },
        { id: '3', name: 'Bruna Lima' },
        { id: '4', name: 'Carla Dias' },
        { id: '5', name: 'Marina Costa' }
    ];

    list(): Modality[] {
        if (!isPlatformBrowser(this.platformId)) {
            return ORIGINAL_MODALITIES.map(item => ({ ...item }));
        }
        try {
            const json = localStorage.getItem(this.storageKey);
            if (json !== null) {
                const items: unknown = JSON.parse(json);
                if (Array.isArray(items)) return items as Modality[];
            }
        } catch {
            return ORIGINAL_MODALITIES.map(item => ({ ...item }));
        }
        return ORIGINAL_MODALITIES.map(item => ({ ...item }));
    }

    listWithClassTotals(): Modality[] {
        const turmas = this.listClasses();
        return this.list().map(item => ({
            ...item,
            classesCount: turmas.filter(turma => turma.modalityId === item.id).length,
            studentsCount: turmas
                .filter(turma => turma.modalityId === item.id)
                .reduce((soma, turma) => soma + turma.enrolled, 0)
        }));
    }

    byId(id: string): Modality | undefined {
        return this.list().find(item => item.id === id);
    }

    create(input: NewModality): void {
        const name = input.name.trim();
        if (!name) throw new Error('Informe o nome da modalidade.');
        if (![input.minAge, input.maxAge, input.monthlyAbsenceLimit].every(Number.isInteger)) {
            throw new Error('As idades e o limite de faltas devem ser números inteiros.');
        }
        if (input.minAge < 0 || input.maxAge > 120 || input.maxAge < input.minAge) {
            throw new Error('Confira a faixa etária informada.');
        }
        if (input.monthlyAbsenceLimit < 0 || input.monthlyAbsenceLimit > 31) {
            throw new Error('Informe um limite de 0 a 31 faltas mensais.');
        }
        const hub = this.hubs.find(item => item.id === input.hubId);
        if (!hub) throw new Error('Escolha um polo válido.');
        const items = this.list();
        if (items.some(item => item.name.toLocaleLowerCase('pt-BR') === name.toLocaleLowerCase('pt-BR'))) {
            throw new Error('Já existe uma modalidade com esse nome.');
        }
        items.push({
            ...input,
            id: `demo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            name,
            hubName: hub.name,
            iconBg: '#EAF1FB',
            iconColor: '#2563A8',
            classesCount: 0,
            studentsCount: 0,
            active: true
        });
        this.persist(items);
    }

    setActive(id: string, active: boolean): void {
        const items = this.list();
        const target = items.find(item => item.id === id);
        if (!target) throw new Error('Modalidade não encontrada.');
        target.active = active;
        this.persist(items);
    }

    remove(id: string): void {
        const items = this.list();
        const target = items.find(item => item.id === id);
        if (!target) throw new Error('Modalidade não encontrada.');
        if (target.classesCount > 0) {
            throw new Error('Não é possível excluir uma modalidade que possui turmas.');
        }
        this.persist(items.filter(item => item.id !== id));
    }

    listClasses(): ClassGroup[] {
        if (!isPlatformBrowser(this.platformId)) {
            return ORIGINAL_CLASSES.map(item => ({ ...item }));
        }
        try {
            const json = localStorage.getItem(this.classesKey);
            if (json !== null) {
                const items: unknown = JSON.parse(json);
                if (Array.isArray(items)) return items as ClassGroup[];
            }
        } catch {
            return ORIGINAL_CLASSES.map(item => ({ ...item }));
        }
        return ORIGINAL_CLASSES.map(item => ({ ...item }));
    }

    classesOf(modalityId: string): ClassGroup[] {
        return this.listClasses().filter(item => item.modalityId === modalityId);
    }

    classById(id: string): ClassGroup | undefined {
        return this.listClasses().find(item => item.id === id);
    }

    createClass(input: NewClassGroup): void {
        const items = this.listClasses();
        const hub = this.checkClass(input, items, null);
        items.push({
            ...input,
            id: `turma-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            name: input.name.trim(),
            location: input.location.trim(),
            hubName: hub.name,
            enrolled: 0,
            waiting: 0,
            active: true
        });
        this.persistClasses(items);
    }

    updateClass(id: string, input: NewClassGroup): void {
        const items = this.listClasses();
        const target = items.find(item => item.id === id);
        if (!target) throw new Error('Turma não encontrada.');
        const hub = this.checkClass(input, items, id);
        if (input.capacity < target.enrolled) {
            throw new Error(`A turma já tem ${target.enrolled} alunos; as vagas não podem ser menores que isso.`);
        }
        Object.assign(target, input, {
            name: input.name.trim(),
            location: input.location.trim(),
            hubName: hub.name
        });
        this.persistClasses(items);
    }

    setClassActive(id: string, active: boolean): void {
        const items = this.listClasses();
        const target = items.find(item => item.id === id);
        if (!target) throw new Error('Turma não encontrada.');
        if (!active && target.enrolled > 0) {
            throw new Error('Não é possível inativar uma turma com alunos matriculados.');
        }
        target.active = active;
        this.persistClasses(items);
    }

    private checkClass(input: NewClassGroup, items: ClassGroup[], ignoreId: string | null): HubOption {
        const name = input.name.trim();
        if (!name) throw new Error('Informe o nome da turma.');
        if (!input.teacher) throw new Error('Escolha o professor responsável.');
        if (!input.location.trim()) throw new Error('Informe o local da turma.');
        if (!input.days.length) throw new Error('Escolha pelo menos um dia da semana.');
        if (!input.start || !input.end) throw new Error('Informe o horário de início e de término.');
        if (input.end <= input.start) throw new Error('O término deve ser depois do início.');
        if (!Number.isInteger(input.capacity) || input.capacity < 1 || input.capacity > 60) {
            throw new Error('As vagas devem ser um número inteiro de 1 a 60.');
        }
        if (!Number.isInteger(input.monthlyAbsenceLimit)
            || input.monthlyAbsenceLimit < 0
            || input.monthlyAbsenceLimit > 31) {
            throw new Error('Informe um limite de 0 a 31 faltas mensais.');
        }
        const hub = this.hubs.find(item => item.id === input.hubId);
        if (!hub) throw new Error('Escolha um polo válido.');
        const repetida = items.some(item =>
            item.id !== ignoreId
            && item.modalityId === input.modalityId
            && item.name.toLocaleLowerCase('pt-BR') === name.toLocaleLowerCase('pt-BR')
        );
        if (repetida) throw new Error('Já existe uma turma com esse nome nesta modalidade.');
        return hub;
    }

    private persistClasses(items: ClassGroup[]): void {
        if (!isPlatformBrowser(this.platformId)) {
            throw new Error('O cadastro de demonstração só funciona no navegador.');
        }
        try {
            localStorage.setItem(this.classesKey, JSON.stringify(items));
        } catch {
            throw new Error('Não foi possível salvar os dados neste navegador.');
        }
    }

    private persist(items: Modality[]): void {
        if (!isPlatformBrowser(this.platformId)) {
            throw new Error('O cadastro de demonstração só funciona no navegador.');
        }
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(items));
        } catch {
            throw new Error('Não foi possível salvar os dados neste navegador.');
        }
    }
}