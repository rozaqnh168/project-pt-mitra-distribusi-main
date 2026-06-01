const db = require('../config/db');

exports.getAllProduk = (req, res) => {
    db.query(
        'SELECT * FROM produk',
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json(result);
        }
    );
};

exports.getProdukById = (req, res) => {
    const { id } = req.params;
    db.query(
        'SELECT * FROM produk WHERE id_produk=?',
        [id],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json(result);
        }
    );
};

exports.searchProduk = (req, res) => {
    const { nama_produk, id_kategori, id_pemasok } = req.query;
    let sql = 'SELECT * FROM produk';
    const params = [];

    if (nama_produk) {
        sql += ' WHERE nama_produk LIKE ?';
        params.push(`%${nama_produk}%`);
    } else if (id_kategori) {
        sql += ' WHERE id_kategori = ?';
        params.push(id_kategori);
    } else if (id_pemasok) {
        sql += ' WHERE id_pemasok = ?';
        params.push(id_pemasok);
    }

    db.query(sql, params, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};

exports.searchProduk = (req, res) => {
    const { nama_produk, id_kategori, id_pemasok } = req.query;
    let sql = 'SELECT * FROM produk';
    const params = [];

    if (nama_produk) {
        sql += ' WHERE nama_produk LIKE ?';
        params.push(`%${nama_produk}%`);
    } else if (id_kategori) {
        sql += ' WHERE id_kategori = ?';
        params.push(id_kategori);
    } else if (id_pemasok) {
        sql += ' WHERE id_pemasok = ?';
        params.push(id_pemasok);
    }

    db.query(sql, params, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
};

exports.createProduk = (req, res) => {

    const {
        nama_produk,
        id_kategori,
        id_pemasok,
        harga_beli,
        harga_jual,
        stok_total
    } = req.body;

    const sql = `
        INSERT INTO produk
        (
            nama_produk,
            id_kategori,
            id_pemasok,
            harga_beli,
            harga_jual,
            stok_total
        )
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            nama_produk,
            id_kategori,
            id_pemasok,
            harga_beli,
            harga_jual,
            stok_total
        ],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({
                message: 'Produk berhasil ditambahkan'
            });
        }
    );
};

exports.updateProduk = (req, res) => {

    const { id } = req.params;

    const {
        nama_produk,
        id_kategori,
        id_pemasok,
        harga_beli,
        harga_jual,
        stok_total
    } = req.body;

    const sql = `
        UPDATE produk
        SET
            nama_produk = ?,
            id_kategori = ?,
            id_pemasok = ?,
            harga_beli = ?,
            harga_jual = ?,
            stok_total = ?
        WHERE id_produk = ?
    `;

    db.query(
        sql,
        [
            nama_produk,
            id_kategori,
            id_pemasok,
            harga_beli,
            harga_jual,
            stok_total,
            id
        ],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({
                message: 'Produk berhasil diupdate'
            });
        }
    );
};

exports.deleteProduk = (req, res) => {

    const { id } = req.params;

    db.query(
        'DELETE FROM produk WHERE id_produk=?',
        [id],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({
                message: 'Produk berhasil dihapus'
            });
        }
    );
};