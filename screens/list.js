import { useState } from "react";
import {
    FlatList,
    Image,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const datas = [
    {
        id: 1,
        title:
            "Telkom Indonesia Gelar Acara Site Visit Implementasi Digital Culture di Telkom University Surabaya",
        image:
            "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/08/telkom-indonesia-1200x600.jpg?lossy=2&strip=1&webp=1",
        description:
            "Surabaya, Agustus 2024 - PT Telkom Indonesia mengadakan acara site visit untuk implementasi Digital Culture yang bertempat di Aula Telkom University Surabaya pada hari Jumat (23/08/2024). Acara ini merupakan bagian dari rangkaian program Satyalancana Wira Karya  yang dinilai langsung oleh Kementerian Komunikasi dan Informatika. Acara dimulai di Telkom Landmark Tower Surabaya dan dilanjutkan dengan kunjungan […]",
    },
    {
        id: 2,
        title: "Tel-U Surabaya Gelar Sosialisasi Bandung Techno Park",
        image:
            "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/08/kekayaan-intelektual-1200x600.jpg?lossy=2&strip=1&webp=1",
        description:
            "Surabaya, Agustus 2024 - Tak henti berkarya dan berguna dalam masyarakat, kali ini Telkom University Surabaya menunjukkan komitmennya dalam pengabdian masyarakat dengan mengimplementasikan sistem mixer audio digital di Masjid Al Hidayah, Surabaya pada Juli (28/07/2024). Sebagai bagian dari program pengabdian masyarakat yang bertujuan untuk meningkatkan kualitas suara dan kenyamanan jamaah saat beribadah. Implementasi mixer audio […]",
    },
    {
        id: 3,
        title:
            "Soft Launching Laboratorium Motion di Telkom University Surabaya",
        image:
            "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/08/motion-capture-1200x600.jpg?lossy=2&strip=1&webp=1",
        description:
            "Surabaya, Agustus 2024 - Telkom University Surabaya menggelar soft launching dan pengenalan Laboratorium Motion pada Kamis (01/08/2024) yang dihadiri oleh Wakil Direktur Bidang Admisi dan Marketing, Agoes Windarto S.T., M.M., serta direktur Summit Feature Sendirian Berhad, Mohammad Azlan bin Mohammed Shafie. Acara ini berlangsung meriah dengan kehadiran berbagai tamu undangan yang memiliki minat yang sama […]",
    },
    {
        id: 4,
        title: "Tingkatkan Kualitas Pengelolaan Jurnal Ilmiah: Telkom University Surabaya Gelar Workshop Migrasi Web Jurnal",
        image: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/05/workshop-migrasi-web-1200x600.jpg?lossy=2&strip=1&webp=1",
        description: "Surabaya, Mei 2024 - Upaya meningkatkan kualitas dan efisiensi pengelolaan jurnal ilmiah menjadi satu hal yang diutamakan, oleh karenanya pada Jumat (17/05/2024) Telkom University Surabaya menyelenggarakan acara “Workshop Migrasi Web Jurnal Telkom University Surabaya”. Acara ini menghadirkan Yoga Dwi Arianda, S.T., yang menjabat sebagai Koordinator Publikasi Ilmiah dan Jurnal Ilmiah Kemdikbudristek, sebagai pemateri utama. Kepala […]",
    },
    {
        id: 5,
        title: "Menggali Potensi Desa: Telkom University Surabaya Mendukung UMKM di Tambak Kalisogo",
        image: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/03/Telkom-University-Surabaya-2-1200x600.jpg?lossy=2&strip=1&webp=1",
        description: "Surabaya, Maret 2024 - Desa Tambak Kalisogo, Sidoarjo menjadi semarak pada 18 Januari 2024 lalu saat Tim Telkom University Surabaya yang dipimpin oleh Achmad Muzakki S.kom., M.kom bersama anggotanya Fidi Wincoko Putro, S.ST., M.Kom dan Tita Ayu Rospricilia, S.Kom., M.Kom menyelenggarakan kegiatan pengabdian masyarakat (pengmas) yang bertujuan untuk mengenalkan aplikasi untuk mempermudah akses informasi serta […]",
    },
    {
        id: 6,
        title: "Telkom University Surabaya Hadirkan Inovasi Pengganti Bantalan Roda Semi Otonom Tank Leopard berbasis Electric Forklift Khusus untuk Penguatan Alutsista TNI",
        image: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/02/tank-leopard.jpg?lossy=2&strip=1&webp=1",
        description: "Surabaya, Februari 2024 - Seiring perubahan geopolitik strategis yang terjadi baik di tingkat global juga regional mendorong seluruh negara termasuk Indonesia untuk memperkuat keamanan teritorinya. Salah satu bagian terpenting yakni perlengkapan Alat Utama Sistem Senjata Tentara Nasional Indonesia (Alutsista) TNI sebagai gigi kekuatan negara. Karenanya, urgensi pembaruan alusista menjadi agenda penting sejak banyaknya pelanggaran batas […]",
    },
    {
        id: 7,
        title: "Sosialisasi PKM 2024 Bersama Tim Pemenangan Tel-U Surabaya",
        image: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/02/pkm-2024-1-1200x600.jpeg?lossy=2&strip=1&webp=1",
        description: "Surabaya, Februari 2024 - Program Kreativitas Mahasiswa (PKM) 2024 datang lagi, siapkah dirimu? PKM sebagai sebuah wadah dalam memfasilitasi potensi yang dimiliki mahasiswa Indonesia untuk mengembangkan ide, gagasan, serta ilmu yang telah dipelajari di perkuliahan kepada masyarakat. Program Kreativitas Mahasiswa menjadi langkah strategis dalam menciptakan lingkungan pembelajaran yang inspiratif. Ini merupakan kompetensi bergengsi bagi mahasiswa […]",
    },
    {
        id: 8,
        title: "Transformasi Digital Al-Barra Studio Melalui Pembuatan Website oleh Institut Teknologi Telkom Surabaya",
        image: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2023/11/transformasi-digital.jpg?lossy=2&strip=1&webp=1",
        description: "Surabaya, November 2023 - Transformasi digital semakin meluas ke berbagai bidang dan menjadi kunci utama untuk mendukung perkembangan usaha di era ini. Al-Barra Studio di Kota Malang turut merasakan dampak positif dari transformasi digital ini, berkat kolaborasi dengan Tim Pengabdian kepada Masyarakat Institut Teknologi Telkom Surabaya. Tim Pengabdian kepada Masyarakat Institut Teknologi Telkom Surabaya mengunjungi […]",
    },
    {
        id: 9,
        title: "Program Pengabdian Masyarakat Telkom University Surabaya Bantu UMKM Desa Panjunan Go Digital dan Raih Pasar Internasional",
        image: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/09/umkm-go-digital-1200x600.jpg?lossy=2&strip=1&webp=1",
        description: "Surabaya, September 2024 – Telkom University Kampus Surabaya melalui program Pengabdian kepada Masyarakat telah berhasil memberikan dampak signifikan terhadap Usaha Mikro, Kecil, dan Menengah (UMKM) di Desa Panjunan, Gresik. Program ini dipimpin oleh Arni Muarifah Amri, S.T., M.T., dan didukung oleh anggota tim yang terdiri dari Dr. Dyah Putri Rahmawati, Dewi Rahmawati, S.Kom., M.Kom., serta para mahasiswa seperti Deo Farady Santoso, Devit Erlingga Arafiudin, Yemima Alda Puturuhu, Raihan Siyun, dan Evi Fitriya.",
    },
    {
        id: 10,
        title: "Workshop Social Media Marketing dari INDIBIZ Memberdayakan Pedagang Lokal",
        image: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/07/social-media-marketing-1-1200x600.jpg?lossy=2&strip=1&webp=1",
        description: "Surabaya, Juli 2024 – Selasa (16/07/2024), Telkom University Surabaya menjadi tempat diselenggarakannya Workshop Social Media Marketing oleh INDIBIZ. Acara ini bertujuan untuk membekali para pedagang di Sentra Wisata Kuliner (SWK) Ketintang Surabaya dengan keterampilan penting untuk memanfaatkan media sosial sebagai alat pemasaran yang efektif. Menyadari bahwa pasar utama para pedagang adalah mahasiswa yang merupakan pengguna aktif media sosial, inisiatif ini bertujuan untuk meningkatkan strategi promosi mereka.",
    },
];

const List = () => {
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.view}
            onPress={() => {
                setSelectedItem(item);
                setModalVisible(true);
            }}
        >
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.text}>{item.title}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={{ flex: 1, backgroundColor: "#fff" }}>
            <FlatList
                data={datas}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={{ paddingBottom: 0 }}
            />

            {/* Modal */}
            <Modal
                visible={modalVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalBackground}>
                    <View style={styles.modalContainer}>
                        {selectedItem && (
                            <ScrollView showsVerticalScrollIndicator={false}>
                                <Image
                                    source={{ uri: selectedItem.image }}
                                    style={styles.modalImage}
                                />
                                <Text style={styles.modalTitle}>{selectedItem.title}</Text>
                                <Text style={styles.modalDesc}>{selectedItem.description}</Text>
                            </ScrollView>
                        )}
                        <Pressable
                            style={styles.closeButton}
                            onPress={() => setModalVisible(false)}
                        >
                            <Text style={styles.closeText}>Tutup</Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    view: {
        padding: 15,
        borderBottomColor: "#dddddd",
        borderBottomWidth: 1,
    },
    image: {
        height: 200,
        width: "100%",
        borderRadius: 10,
    },
    text: {
        fontSize: 18,
        paddingTop: 10,
    },
    modalBackground: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContainer: {
        width: "80%",
        height: "65%",
        backgroundColor: "#fff",
        borderRadius: 10,
        padding: 20,
    },
    modalImage: {
        height: 180,
        width: "100%",
        borderRadius: 10,
        marginBottom: 15,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
    },
    modalDesc: {
        fontSize: 15,
        textAlign: "justify",
        color: "#444",
    },
    closeButton: {
        backgroundColor: "#AA0002",
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 10,
    },
    closeText: {
        color: "white",
        fontWeight: "bold",
    },
});

export default List;