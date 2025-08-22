import React, { useState } from 'react';
import { Plus, Trash2, Download, Printer, Eye } from 'lucide-react';

const FacturaPOS = () => {
  const [businessInfo, setBusinessInfo] = useState({
    name: 'POLLOS ASADOS MAMACHULA',
    phone: '900.002.222-34',
    document: '32160818879',
    email: 'ventas@pollosmamachula.com'
  });

  const [productos, setProductos] = useState([
    {
      id: 1,
      cantidad: 1,
      descripcion: 'pollo asado',
      valorUnitario: 32000,
      total: 32000
    }
  ]);

  const [descuento, setDescuento] = useState(0);

  const agregarProducto = () => {
    const nuevoId = Math.max(...productos.map(p => p.id), 0) + 1;
    const nuevoProducto = {
      id: nuevoId,
      cantidad: 1,
      descripcion: '',
      valorUnitario: 0,
      total: 0
    };
    setProductos([...productos, nuevoProducto]);
  };

  const eliminarProducto = (id) => {
    if (productos.length > 1) {
      setProductos(productos.filter(p => p.id !== id));
    }
  };

  const actualizarProducto = (id, campo, valor) => {
    setProductos(productos.map(p => {
      if (p.id === id) {
        const productoActualizado = { ...p, [campo]: valor };
        if (campo === 'cantidad' || campo === 'valorUnitario') {
          productoActualizado.total = Number(productoActualizado.cantidad) * Number(productoActualizado.valorUnitario);
        }
        return productoActualizado;
      }
      return p;
    }));
  };

  const subtotal = productos.reduce((sum, p) => sum + Number(p.total || 0), 0);
  const totalFinal = subtotal - Number(descuento || 0);

  const formatearPrecio = (precio) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(Number(precio) || 0);
  };

  const generarPDF = () => {
    const ahora = new Date();
    const fecha = ahora.toLocaleDateString('es-CO');
    const hora = ahora.toLocaleTimeString('es-CO', {hour: '2-digit', minute: '2-digit'});
    
    const contenidoHTML = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Ticket POS</title>
  <style>
    @page { size: 80mm auto; margin: 2mm; }
    body { 
      font-family: 'Courier New', monospace;
      font-size: 12px;
      line-height: 1.2;
      width: 76mm;
      margin: 0 auto;
      color: #000;
      background: #fff;
      padding: 3mm;
    }
    .header { 
      text-align: center; 
      margin-bottom: 8px; 
      border-bottom: 1px dashed #000; 
      padding-bottom: 6px; 
    }
    .business-name { 
      font-size: 14px; 
      font-weight: bold; 
      margin-bottom: 3px; 
    }
    .business-info { 
      font-size: 10px; 
      margin: 1px 0; 
    }
    .fecha { 
      text-align: center; 
      font-size: 11px; 
      margin: 6px 0; 
      border-bottom: 1px dashed #000; 
      padding-bottom: 4px; 
    }
    .producto-item { 
      margin-bottom: 4px; 
      padding-bottom: 2px; 
      border-bottom: 1px dotted #ccc;
    }
    .producto-desc { 
      font-weight: bold; 
      margin-bottom: 1px; 
    }
    .producto-linea { 
      display: flex; 
      justify-content: space-between; 
      font-size: 10px; 
    }
    .totales { 
      border-top: 1px dashed #000; 
      padding-top: 6px; 
      margin-top: 8px;
    }
    .total-row { 
      display: flex; 
      justify-content: space-between; 
      margin-bottom: 2px; 
    }
    .total-final { 
      border-top: 1px solid #000; 
      border-bottom: 1px solid #000;
      font-weight: bold; 
      font-size: 13px; 
      padding: 4px 0; 
      margin-top: 4px; 
    }
    .footer { 
      text-align: center; 
      margin-top: 10px; 
      border-top: 1px dashed #000; 
      padding-top: 6px; 
      font-size: 9px; 
    }
    .btn-container {
      text-align: center;
      margin: 15px 0;
      padding: 10px;
      background: #f8f9fa;
      border: 1px solid #ddd;
      border-radius: 5px;
    }
    .btn {
      padding: 8px 15px;
      margin: 5px;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
    }
    .btn:hover { background: #0056b3; }
    .btn-print { background: #28a745; }
    .btn-print:hover { background: #1e7e34; }
    .btn-close { background: #dc3545; }
    .btn-close:hover { background: #c82333; }
    @media print {
      .btn-container { display: none !important; }
    }
  </style>
</head>
<body>
  <div class="btn-container">
    <div style="margin-bottom: 10px; font-weight: bold; color: #333;">
      📄 Opciones del Ticket
    </div>
    <button class="btn btn-print" onclick="window.print()">🖨️ Guardar como PDF</button>
    <button class="btn btn-close" onclick="window.close()">❌ Cerrar</button>
    <div style="margin-top: 8px; font-size: 11px; color: #666;">
      💡 Usa Ctrl+P y selecciona "Guardar como PDF"
    </div>
  </div>

  <div class="header">
    <div class="business-name">${businessInfo.name}</div>
    <div class="business-info">${businessInfo.phone}</div>
    <div class="business-info">NIT: ${businessInfo.document}</div>
    <div class="business-info">${businessInfo.email}</div>
  </div>
  
  <div class="fecha">Fecha: ${fecha} ${hora}</div>
  
  <div class="productos">
    ${productos.map(p => `
    <div class="producto-item">
      <div class="producto-desc">${p.descripcion || 'Producto'}</div>
      <div class="producto-linea">
        <span>${p.cantidad} x $${Number(p.valorUnitario || 0).toLocaleString('es-CO')}</span>
        <span>$${Number(p.total || 0).toLocaleString('es-CO')}</span>
      </div>
    </div>
    `).join('')}
  </div>
  
  <div class="totales">
    <div class="total-row">
      <span>SUBTOTAL:</span>
      <span>$${subtotal.toLocaleString('es-CO')}</span>
    </div>
    ${descuento > 0 ? `
    <div class="total-row">
      <span>DESCUENTO:</span>
      <span>-$${descuento.toLocaleString('es-CO')}</span>
    </div>
    ` : ''}
    <div class="total-row total-final">
      <span>TOTAL:</span>
      <span>$${totalFinal.toLocaleString('es-CO')}</span>
    </div>
  </div>
  
  <div class="footer">
    ¡GRACIAS POR SU COMPRA!<br>
    VUELVA PRONTO
  </div>
</body>
</html>`;

    const ventana = window.open('', '_blank', 'width=400,height=600');
    if (ventana) {
      ventana.document.write(contenidoHTML);
      ventana.document.close();
    } else {
      alert('Permite las ventanas emergentes para generar el PDF');
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-100 min-h-screen">
      <div className="bg-white rounded-lg shadow-lg p-6">
        
        {/* Título */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">🧾 Sistema POS</h1>
          <p className="text-gray-600">Sistema de facturación para tickets térmicos 80mm</p>
        </div>

        {/* Información del Negocio */}
        <div className="mb-6 border-2 border-blue-300 rounded-lg p-4 bg-blue-50">
          <h2 className="text-xl font-bold mb-4 text-blue-800 text-center">📝 Información del Negocio</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre del Negocio:
              </label>
              <input
                type="text"
                value={businessInfo.name}
                onChange={(e) => setBusinessInfo({...businessInfo, name: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                placeholder="Ej: Mi Restaurante"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Teléfono:
              </label>
              <input
                type="text"
                value={businessInfo.phone}
                onChange={(e) => setBusinessInfo({...businessInfo, phone: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                placeholder="Ej: 300-123-4567"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                NIT / Documento:
              </label>
              <input
                type="text"
                value={businessInfo.document}
                onChange={(e) => setBusinessInfo({...businessInfo, document: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                placeholder="Ej: 900.123.456-7"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Correo Electrónico:
              </label>
              <input
                type="email"
                value={businessInfo.email}
                onChange={(e) => setBusinessInfo({...businessInfo, email: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                placeholder="Ej: info@minegocio.com"
              />
            </div>
          </div>
          
          <div className="mt-4 text-center">
            <p className="text-sm text-blue-700">💡 Esta información aparecerá en tu ticket impreso</p>
          </div>
        </div>

        {/* Vista Previa */}
        <div className="mb-6 border-2 border-green-300 rounded-lg p-4 bg-green-50">
          <h3 className="text-lg font-bold text-green-800 mb-3 text-center flex items-center justify-center gap-2">
            <Eye size={20} />
            Vista Previa del Ticket
          </h3>
          <div className="max-w-sm mx-auto p-4 bg-white border-2 border-gray-300 rounded-lg font-mono text-sm shadow-lg">
            <div className="text-center border-b border-dashed border-gray-400 pb-3 mb-3">
              <div className="font-bold text-base">{businessInfo.name}</div>
              <div className="text-xs mt-1">{businessInfo.phone}</div>
              <div className="text-xs">NIT: {businessInfo.document}</div>
              <div className="text-xs">{businessInfo.email}</div>
            </div>
            <div className="text-center text-xs mb-3 border-b border-dashed border-gray-400 pb-2">
              Fecha: {new Date().toLocaleDateString('es-CO')} {new Date().toLocaleTimeString('es-CO', {hour: '2-digit', minute: '2-digit'})}
            </div>
            <div className="text-xs space-y-2">
              {productos.slice(0, 3).map(p => (
                <div key={p.id} className="border-b border-dotted border-gray-300 pb-1">
                  <div className="font-semibold">{p.descripcion || 'Producto'}</div>
                  <div className="flex justify-between">
                    <span>{p.cantidad} x ${Number(p.valorUnitario || 0).toLocaleString('es-CO')}</span>
                    <span>${Number(p.total || 0).toLocaleString('es-CO')}</span>
                  </div>
                </div>
              ))}
              {productos.length > 3 && <div className="text-center text-gray-500 italic">... y {productos.length - 3} productos más</div>}
            </div>
            <div className="border-t border-dashed border-gray-400 pt-2 mt-3 text-sm">
              <div className="flex justify-between font-bold">
                <span>TOTAL:</span>
                <span>${totalFinal.toLocaleString('es-CO')}</span>
              </div>
            </div>
            <div className="text-center text-xs mt-3 border-t border-dashed border-gray-400 pt-2">
              ¡GRACIAS POR SU COMPRA!<br />
              VUELVA PRONTO
            </div>
          </div>
        </div>

        {/* Productos */}
        <div className="mb-6 border-2 border-purple-300 rounded-lg p-4 bg-purple-50">
          <h3 className="text-xl font-bold text-purple-800 mb-4 text-center">🛒 Gestión de Productos</h3>
          
          <div className="mb-4 text-center">
            <button
              onClick={agregarProducto}
              className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors mx-auto shadow-lg"
            >
              <Plus size={20} />
              Agregar Producto
            </button>
            <p className="text-sm text-purple-700 mt-2">Productos agregados: {productos.length}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border-2 border-gray-400 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-gray-200">
                  <th className="border border-gray-400 p-3 text-left w-20">Cant.</th>
                  <th className="border border-gray-400 p-3 text-left">Descripción</th>
                  <th className="border border-gray-400 p-3 text-left w-32">Vlr Unit.</th>
                  <th className="border border-gray-400 p-3 text-left w-32">Total</th>
                  <th className="border border-gray-400 p-3 text-center w-20">Acción</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((producto) => (
                  <tr key={producto.id} className="hover:bg-gray-50">
                    <td className="border border-gray-400 p-2">
                      <input
                        type="number"
                        min="1"
                        value={producto.cantidad}
                        onChange={(e) => actualizarProducto(producto.id, 'cantidad', parseInt(e.target.value) || 1)}
                        className="w-full p-2 border border-gray-300 rounded text-center outline-none focus:border-purple-500"
                      />
                    </td>
                    <td className="border border-gray-400 p-2">
                      <input
                        type="text"
                        value={producto.descripcion}
                        onChange={(e) => actualizarProducto(producto.id, 'descripcion', e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded outline-none focus:border-purple-500"
                        placeholder="Descripción del producto"
                      />
                    </td>
                    <td className="border border-gray-400 p-2">
                      <input
                        type="number"
                        min="0"
                        value={producto.valorUnitario}
                        onChange={(e) => actualizarProducto(producto.id, 'valorUnitario', parseInt(e.target.value) || 0)}
                        className="w-full p-2 border border-gray-300 rounded text-right outline-none focus:border-purple-500"
                        placeholder="0"
                      />
                    </td>
                    <td className="border border-gray-400 p-3 font-bold bg-green-100 text-right text-green-700">
                      {formatearPrecio(producto.total)}
                    </td>
                    <td className="border border-gray-400 p-2 text-center">
                      <button
                        onClick={() => eliminarProducto(producto.id)}
                        className="text-red-500 hover:text-red-700 disabled:text-gray-400 p-1"
                        disabled={productos.length === 1}
                        title={productos.length === 1 ? "Debe tener al menos un producto" : "Eliminar producto"}
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Totales */}
        <div className="mb-6 border-2 border-green-300 rounded-lg p-4 bg-green-50">
          <h3 className="text-xl font-bold text-green-800 mb-4 text-center">💰 Resumen de Totales</h3>
          <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-3 text-lg">
              <span className="font-semibold">Subtotal:</span>
              <span className="font-semibold">{formatearPrecio(subtotal)}</span>
            </div>
            
            <div className="flex justify-between items-center mb-4">
              <span className="font-semibold">Descuento:</span>
              <div className="flex items-center gap-2">
                <span className="text-sm">$</span>
                <input
                  type="number"
                  min="0"
                  max={subtotal}
                  value={descuento}
                  onChange={(e) => setDescuento(parseInt(e.target.value) || 0)}
                  className="w-24 p-2 border border-gray-300 rounded text-right outline-none focus:border-green-500"
                  placeholder="0"
                />
              </div>
            </div>
            
            <div className="flex justify-between items-center pt-4 border-t-2 border-green-400">
              <span className="font-bold text-2xl text-green-700">TOTAL:</span>
              <span className="font-bold text-2xl text-green-700">{formatearPrecio(totalFinal)}</span>
            </div>
          </div>
        </div>

        {/* Botones de Acción */}
        <div className="mb-6 border-2 border-orange-300 rounded-lg p-4 bg-orange-50">
          <h3 className="text-xl font-bold text-orange-800 mb-4 text-center">🖨️ Opciones de Impresión</h3>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={generarPDF}
              className="flex items-center gap-2 px-8 py-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-lg"
            >
              <Download size={24} />
              Generar PDF
            </button>
            
            {/* <button
              onClick={() => window.print()}
              className="flex items-center gap-2 px-8 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-lg"
            >
              <Printer size={24} />
              Imprimir Página
            </button> */}
          </div>
        </div>

        {/* Instrucciones */}
        <div className="border-2 border-blue-300 rounded-lg p-4 bg-blue-50">
          <h3 className="font-bold text-blue-800 mb-3 text-center text-lg">📋 Instrucciones</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-700">
            <div className="bg-white p-3 rounded border">
              <h4 className="font-bold mb-2">🔴 Para generar PDF:</h4>
              <ol className="list-decimal list-inside space-y-1">
                <li>Haz clic en "Generar PDF"</li>
                <li>Se abre una ventana nueva</li>
                <li>Haz clic en "Guardar como PDF"</li>
                <li>Presiona Ctrl+P</li>
                <li>Selecciona "Guardar como PDF"</li>
              </ol>
            </div>
            <div className="bg-white p-3 rounded border">
              <h4 className="font-bold mb-2">🟢 Para imprimir directo:</h4>
              <ol className="list-decimal list-inside space-y-1">
                <li>Haz clic en "Imprimir Página"</li>
                <li>Se abre el diálogo de impresión</li>
                <li>Selecciona tu impresora</li>
                <li>Ajusta configuraciones si es necesario</li>
                <li>Haz clic en "Imprimir"</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacturaPOS;