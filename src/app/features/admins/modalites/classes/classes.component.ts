import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';

import { ClassGroup, ModalityDemoStore } from '../modality-demo.store';

interface ScheduleCell {
    classGroup: ClassGroup | null;
}

interface ScheduleRow {
    hour: string;
    cells: ScheduleCell[];
}

@Component({
    selector: 'app-classes',
    standalone: true,
    imports: [CommonModule, ButtonModule],
    templateUrl: './classes.component.html',
    styleUrl: './classes.component.scss'
})
export class ClassesComponent implements OnInit {

    private readonly route = inject(ActivatedRoute);
    private readonly router = inject(Router);
    private readonly store = inject(ModalityDemoStore);

    readonly weekDays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'];
    readonly dayNames = ['segunda', 'terça', 'quarta', 'quinta', 'sexta'];

    modalityId = '';
    modalityName = '';
    modalityIcon = 'pi pi-circle-fill';
    modalityIconBg = '#EAF1FB';
    modalityIconColor = '#2563A8';

    classes: ClassGroup[] = [];
    errorMessage = '';

    ngOnInit(): void {
        this.modalityId = this.route.snapshot.paramMap.get('id') ?? '';
        const modality = this.store.byId(this.modalityId);

        if (!modality) {
            this.router.navigate(['/manage-modalites']);
            return;
        }

        this.modalityName = modality.name;
        this.modalityIcon = modality.icon;
        this.modalityIconBg = modality.iconBg;
        this.modalityIconColor = modality.iconColor;
        this.carregar();
    }

    get totalCapacity(): number {
        return this.classes.reduce((soma, t) => soma + t.capacity, 0);
    }

    get totalEnrolled(): number {
        return this.classes.reduce((soma, t) => soma + t.enrolled, 0);
    }

    get totalWaiting(): number {
        return this.classes.reduce((soma, t) => soma + t.waiting, 0);
    }

    get activeClasses(): ClassGroup[] {
        return this.classes.filter(t => t.active);
    }

    get schedule(): ScheduleRow[] {
        const horas = [...new Set(this.activeClasses.map(t => t.start))].sort();
        return horas.map(hora => ({
            hour: hora,
            cells: this.weekDays.map((_, dia) => ({
                classGroup: this.activeClasses.find(t => t.start === hora && t.days.includes(dia)) ?? null
            }))
        }));
    }

    freeSeats(classGroup: ClassGroup): number {
        return classGroup.capacity - classGroup.enrolled;
    }

    isFull(classGroup: ClassGroup): boolean {
        return classGroup.enrolled >= classGroup.capacity;
    }

    shortLabel(classGroup: ClassGroup): string {
        return classGroup.name.split(',')[0];
    }

    whenLabel(classGroup: ClassGroup): string {
        const dias = classGroup.days.map(d => this.dayNames[d]);
        const lista = dias.length > 1
            ? dias.slice(0, -1).join(', ') + ' e ' + dias[dias.length - 1]
            : dias[0];
        const inicio = classGroup.start.replace(':00', 'h').replace(':', 'h');
        const fim = classGroup.end.replace(':00', 'h').replace(':', 'h');
        return `${lista.charAt(0).toUpperCase()}${lista.slice(1)}, das ${inicio} às ${fim}`;
    }

    goBack(): void {
        this.router.navigate(['/manage-modalites']);
    }

    newClass(): void {
        this.router.navigate(['/manage-modalites', this.modalityId, 'classes', 'new']);
    }

    openClass(classGroup: ClassGroup): void {
        this.router.navigate(['/manage-modalites', this.modalityId, 'classes', classGroup.id]);
    }

    toggleActive(classGroup: ClassGroup): void {
        this.errorMessage = '';
        try {
            this.store.setClassActive(classGroup.id, !classGroup.active);
            this.carregar();
        } catch (error) {
            this.errorMessage = error instanceof Error ? error.message : 'Não foi possível alterar a situação.';
        }
    }

    viewStudents(classGroup: ClassGroup): void {
        this.router.navigate(['/admin/alunos'], { queryParams: { turma: classGroup.id } });
    }

    private carregar(): void {
        this.classes = this.store.classesOf(this.modalityId);
    }
}
