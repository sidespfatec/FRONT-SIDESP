import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';
import { SelectModule } from 'primeng/select';

import { ModalityDemoStore } from '../modality-demo.store';

@Component({
    selector: 'app-class-form',
    standalone: true,
    imports: [FormsModule, CardModule, ButtonModule, InputTextModule, SelectModule, MultiSelectModule],
    templateUrl: './class-form.component.html',
    styleUrl: './class-form.component.scss'
})
export class ClassFormComponent implements OnInit {

    private readonly route = inject(ActivatedRoute);
    private readonly router = inject(Router);
    private readonly store = inject(ModalityDemoStore);

    modalityId = '';
    modalityName = '';
    classId: string | null = null;

    name = '';
    teacher = '';
    hubId = '';
    location = '';
    days: number[] = [];
    start = '';
    end = '';
    capacity: number | null = null;
    monthlyAbsenceLimit: number | null = null;

    errorMessage = '';

    readonly hubs = this.store.hubs;
    readonly teachers = this.store.teachers;

    readonly weekDays = [
        { label: 'Segunda', value: 0 },
        { label: 'Terça', value: 1 },
        { label: 'Quarta', value: 2 },
        { label: 'Quinta', value: 3 },
        { label: 'Sexta', value: 4 }
    ];

    ngOnInit(): void {
        this.modalityId = this.route.snapshot.paramMap.get('id') ?? '';
        const modality = this.store.byId(this.modalityId);

        if (!modality) {
            this.router.navigate(['/manage-modalites']);
            return;
        }

        this.modalityName = modality.name;
        this.monthlyAbsenceLimit = modality.monthlyAbsenceLimit ?? null;

        const turmaId = this.route.snapshot.paramMap.get('turmaId');
        if (!turmaId) {
            return;
        }

        const turma = this.store.classById(turmaId);
        if (!turma) {
            this.router.navigate(['/manage-modalites', this.modalityId, 'classes']);
            return;
        }

        this.classId = turma.id;
        this.name = turma.name;
        this.teacher = turma.teacher;
        this.hubId = turma.hubId;
        this.location = turma.location;
        this.days = [...turma.days];
        this.start = turma.start;
        this.end = turma.end;
        this.capacity = turma.capacity;
        this.monthlyAbsenceLimit = turma.monthlyAbsenceLimit;
    }

    get editando(): boolean {
        return this.classId !== null;
    }

    get titulo(): string {
        return this.editando ? 'Editar turma' : 'Nova turma';
    }

    cancel(): void {
        this.router.navigate(['/manage-modalites', this.modalityId, 'classes']);
    }

    save(): void {
        this.errorMessage = '';

        if (this.capacity === null || this.monthlyAbsenceLimit === null) {
            this.errorMessage = 'Informe as vagas e o limite de faltas.';
            return;
        }

        const dados = {
            modalityId: this.modalityId,
            name: this.name,
            teacher: this.teacher,
            hubId: this.hubId,
            location: this.location,
            start: this.start,
            end: this.end,
            days: this.days,
            capacity: this.capacity,
            monthlyAbsenceLimit: this.monthlyAbsenceLimit
        };

        try {
            this.classId
                ? this.store.updateClass(this.classId, dados)
                : this.store.createClass(dados);
            this.cancel();
        } catch (error) {
            this.errorMessage = error instanceof Error ? error.message : 'Não foi possível salvar a turma.';
        }
    }
}
