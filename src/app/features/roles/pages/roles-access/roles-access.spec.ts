import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RolesAccess } from './roles-access';

describe('RolesAccess', () => {
  let component: RolesAccess;
  let fixture: ComponentFixture<RolesAccess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RolesAccess]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RolesAccess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
