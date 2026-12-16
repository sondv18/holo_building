// SPDX-License-Identifier: GPL-3.0-or-later
// Dữ liệu mẫu để dùng thử (chọn trong wizard). Toàn bộ hàng mẫu có tiền tố mã "DEMO"; tên khách, NCC đều là tên giả.
import type { Row } from '../db/database.ts';
import type { AppContext } from '../core/context.ts';
import { loadActor } from './auth.ts';
import { saveProject, saveDriver, saveVehicle } from './building.ts';
import { saveCategory, saveProduct } from './catalog.ts';
import { confirmReceipt, saveReceipt } from './inventory.ts';
import { saveCustomer, saveSupplier } from './partners.ts';

interface U {
  u: string;
  /** hệ số so với đơn vị gốc (số thực, sẽ x1000) */
  f: number;
  retail: number;
  thợ?: number;
  đl?: number;
}

export function seedSampleData(ctx: AppContext, adminId: string): void {
  const actor = loadActor(ctx, adminId, 'seed')!;
  const unit = (name: string) => ctx.db.get<Row>('SELECT id FROM units WHERE name = ?', name)!.id as string;
  const cat = {
    cement: saveCategory(ctx, actor, null, { name: 'Xi măng', active: true }),
    steel: saveCategory(ctx, actor, null, { name: 'Sắt thép', active: true }),
    brick: saveCategory(ctx, actor, null, { name: 'Gạch', active: true }),
    sand: saveCategory(ctx, actor, null, { name: 'Cát đá', active: true }),
    pipe: saveCategory(ctx, actor, null, { name: 'Ống nước, phụ kiện', active: true }),
  };
  const P = (sku: string, name: string, categoryId: string, units: U[]) =>
    saveProduct(ctx, actor, null, {
      sku,
      name,
      categoryId,
      trackInventory: true,
      active: true,
      units: units.map((x) => ({
        unitId: unit(x.u),
        factorMilli: Math.round(x.f * 1000),
        isBase: x.f === 1,
        retailPriceMinor: x.retail,
        contractorPriceMinor: x.thợ ?? null,
        dealerPriceMinor: x.đl ?? null,
        barcodes: [],
        active: true,
      })),
    });
  const ids: Record<string, string> = {};
  ids.cement = P('DEMO01', 'Xi măng PCB40 bao 50kg (mẫu)', cat.cement, [
    { u: 'Bao', f: 1, retail: 95000, thợ: 90000, đl: 86000 },
    { u: 'Tấn', f: 20, retail: 1880000, thợ: 1780000, đl: 1700000 },
  ]);
  ids.rebar = P('DEMO02', 'Thép cây D10 CB300 dài 11,7m (mẫu)', cat.steel, [
    { u: 'Kg', f: 1, retail: 18500, thợ: 17800, đl: 17200 },
    { u: 'Cây', f: 7.22, retail: 134000, thợ: 129000, đl: 124000 },
    { u: 'Tấn', f: 1000, retail: 18000000, thợ: 17500000, đl: 16900000 },
  ]);
  ids.coil = P('DEMO03', 'Thép cuộn D6 (mẫu)', cat.steel, [
    { u: 'Kg', f: 1, retail: 18000, thợ: 17400, đl: 16800 },
    { u: 'Tấn', f: 1000, retail: 17600000, thợ: 17000000, đl: 16500000 },
  ]);
  ids.brick = P('DEMO04', 'Gạch ống 4 lỗ 8x8x18 (mẫu)', cat.brick, [
    { u: 'Viên', f: 1, retail: 1300, thợ: 1250, đl: 1180 },
    { u: 'Nghìn viên', f: 1000, retail: 1250000, thợ: 1200000, đl: 1150000 },
  ]);
  ids.sand = P('DEMO05', 'Cát xây tô (mẫu)', cat.sand, [
    { u: 'm³', f: 1, retail: 350000, thợ: 330000, đl: 320000 },
    { u: 'Xe', f: 5, retail: 1700000, thợ: 1620000, đl: 1570000 },
  ]);
  ids.stone = P('DEMO06', 'Đá 1x2 (mẫu)', cat.sand, [
    { u: 'm³', f: 1, retail: 420000, thợ: 400000, đl: 385000 },
    { u: 'Xe', f: 7.5, retail: 3100000, thợ: 2950000, đl: 2850000 },
  ]);
  ids.pipe = P('DEMO07', 'Ống nhựa PVC D21 cây 4m (mẫu)', cat.pipe, [{ u: 'Cây', f: 1, retail: 32000, thợ: 30000, đl: 28500 }]);

  const supCement = saveSupplier(ctx, actor, null, { name: 'Nhà phân phối xi măng (mẫu)', phone: '0900000001', address: null, note: 'Dữ liệu mẫu', active: true });
  const supSteel = saveSupplier(ctx, actor, null, { name: 'Công ty thép (mẫu)', phone: '0900000002', address: null, note: 'Dữ liệu mẫu', active: true });
  const group = (code: string) => ctx.db.get<Row>('SELECT id FROM customer_groups WHERE code = ?', code)!.id as string;
  const tho = saveCustomer(ctx, actor, null, {
    name: 'Anh Tư thầu xây (mẫu)',
    phone: '0911111111',
    groupId: group('THO'),
    creditLimitMinor: 80000000,
    paymentTermDays: 30,
    address: null,
    taxCode: null,
    note: 'Thợ/đội thi công mẫu',
    active: true,
  });
  const dl = saveCustomer(ctx, actor, null, {
    name: 'Đại lý VLXD Bình An (mẫu)',
    phone: '0922222222',
    groupId: group('DL'),
    creditLimitMinor: 150000000,
    paymentTermDays: 15,
    address: 'Huyện mẫu',
    taxCode: null,
    note: null,
    active: true,
  });
  saveCustomer(ctx, actor, null, { name: 'Chị Lan sửa nhà (mẫu)', phone: '0933333333', groupId: null, creditLimitMinor: 5000000, paymentTermDays: 7, address: null, taxCode: null, note: null, active: true });
  saveProject(ctx, actor, null, {
    customerId: tho,
    name: 'Nhà phố 3 tầng đường số 7 (mẫu)',
    address: 'Số 12 đường số 7, phường mẫu',
    contactName: 'Anh Tư',
    contactPhone: '0911111111',
    distanceKmMilli: 8500,
    status: 'active',
    note: null,
  });
  saveProject(ctx, actor, null, {
    customerId: tho,
    name: 'Nhà xưởng khu công nghiệp (mẫu)',
    address: 'Lô B3 khu công nghiệp mẫu',
    contactName: 'Chú Năm giám sát',
    contactPhone: '0944444444',
    distanceKmMilli: 22000,
    status: 'active',
    note: null,
  });
  saveProject(ctx, actor, null, { customerId: dl, name: 'Kho đại lý (mẫu)', address: 'Huyện mẫu', contactName: null, contactPhone: null, distanceKmMilli: 35000, status: 'active', note: null });
  saveVehicle(ctx, actor, null, { plate: '51C-000.01', name: 'Xe tải 2,5 tấn', capacityNote: '2,5 tấn hoặc 3 m³', active: true });
  saveVehicle(ctx, actor, null, { plate: '51D-000.02', name: 'Xe ben 8 tấn', capacityNote: 'Cát đá 7,5 m³', active: true });
  saveDriver(ctx, actor, null, { name: 'Tài xế Hùng (mẫu)', phone: '0955555555', active: true });
  saveDriver(ctx, actor, null, { name: 'Tài xế Phúc (mẫu)', phone: '0966666666', active: true });

  const baseUnitOf = (productId: string) =>
    ctx.db.get<Row>('SELECT pu.id FROM product_units pu JOIN product_variants v ON v.id = pu.variant_id WHERE v.product_id = ? AND pu.is_base = 1', productId)!.id as string;
  const r1 = saveReceipt(ctx, actor, null, {
    supplierId: supCement,
    note: 'Tồn đầu kỳ (dữ liệu mẫu)',
    items: [
      { productUnitId: baseUnitOf(ids.cement), qtyMilli: 600000, unitCostMinor: 80000 },
      { productUnitId: baseUnitOf(ids.brick), qtyMilli: 30000000, unitCostMinor: 1000 },
      { productUnitId: baseUnitOf(ids.sand), qtyMilli: 80000, unitCostMinor: 270000 },
      { productUnitId: baseUnitOf(ids.stone), qtyMilli: 60000, unitCostMinor: 330000 },
      { productUnitId: baseUnitOf(ids.pipe), qtyMilli: 300000, unitCostMinor: 24000 },
    ],
  });
  confirmReceipt(ctx, actor, r1);
  const r2 = saveReceipt(ctx, actor, null, {
    supplierId: supSteel,
    note: 'Tồn đầu kỳ (dữ liệu mẫu)',
    items: [
      { productUnitId: baseUnitOf(ids.rebar), qtyMilli: 8000000, unitCostMinor: 15800 },
      { productUnitId: baseUnitOf(ids.coil), qtyMilli: 3000000, unitCostMinor: 15500 },
    ],
  });
  confirmReceipt(ctx, actor, r2);
}
