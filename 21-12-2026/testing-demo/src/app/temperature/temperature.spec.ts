import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Temperature } from './temperature';

describe('Temperature', () => {
  let component: Temperature;
  let fixture: ComponentFixture<Temperature>;

  beforeEach(() => {

    TestBed.configureTestingModule({
      imports: [Temperature]
    });

    fixture = TestBed.createComponent(Temperature);

    component = fixture.componentInstance;

    fixture.detectChanges();

  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should return initial temperature', () => {
    expect(component.temperature()).toBe(24);
  });

  it('should increase temperature', () => {
    component.increase();
    expect(component.temperature()).toBe(25);
  });

  it('should decrease temperature', () => {
    component.decrease();
    expect(component.temperature()).toBe(23);
  });

  it('should reset temperature', () => {
    component.increase();
    component.reset();
    expect(component.temperature()).toBe(24);
  });

  it('should return initial temperature after incresing twice and reset', () => {
    component.increase();
    component.increase();
    component.reset();
    expect(component.temperature()).toBe(24);
  });

  it('should not increase temperature beyond 30', () => {
    component.temperature.set(30);
    component.increase();
    expect(component.temperature()).toBe(30);
  });

  it('should not decrease temperature below 16', () => {
    component.temperature.set(16);
    component.decrease();
    expect(component.temperature()).toBe(16);
  });

  it('should increase temperature by 1 when increase button is clicked', () => {
    let increaseBtn = fixture.nativeElement.querySelector('#increaseBtn');
    increaseBtn.click();
    fixture.detectChanges();
    let temperatureDisplay = fixture.nativeElement.querySelector('#temperatureDisplay');
    expect(temperatureDisplay.textContent).toContain('25°C');
  });

  it('should decrease temperature by 1 when decrease button is clicked', () => {
    let decreaseBtn = fixture.nativeElement.querySelector('#decreaseBtn');
    decreaseBtn.click();
    fixture.detectChanges();
    let temperatureDisplay = fixture.nativeElement.querySelector('#temperatureDisplay');
    expect(temperatureDisplay.textContent).toContain('23°C');
  });

  it('should reset temperature when reset button is clicked', () => {
    let increaseBtn = fixture.nativeElement.querySelector('#increaseBtn');
    let resetBtn = fixture.nativeElement.querySelector('#resetBtn');

    increaseBtn.click();
    resetBtn.click();

    fixture.detectChanges();
    let temperatureDisplay = fixture.nativeElement.querySelector('#temperatureDisplay');
    expect(temperatureDisplay.textContent).toContain('24°C');
  });
});
